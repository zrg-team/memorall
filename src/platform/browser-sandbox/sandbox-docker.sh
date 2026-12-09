#!/bin/sh
# Docker for the computer. The daemon runs as root with its data on the data
# disk; the window is a shell for the guest's user, who may use it. The guest
# has no bridge or NAT, so containers share its network (--network host,
# added by the docker command below when none is given).
# `docker.sh start` only starts the daemon.
set -eu

state=/data/docker
log=/var/log/dockerd.log
socket=/run/docker.sock

ready() {
	docker -H "unix://$socket" version >/dev/null 2>&1
}

if ! ready; then
	if [ "${1:-}" != start ]; then echo "Starting Docker..."; fi
	mkdir -p "$state"
	addgroup -S docker 2>/dev/null || true
	addgroup user docker 2>/dev/null || true
	rm -f /run/docker.pid
	# runc fences a container's devices with an eBPF program on its cgroup,
	# and this kernel has no bpf(). Rootless mode is runc's own way to run
	# without that fence: device access then follows the container's mounts.
	runtime=/run/docker-runc
	printf '#!/bin/sh\nexec runc --rootless=true "$@"\n' >"$runtime"
	chmod 755 "$runtime"
	# The guest has no bridge or NAT: a container without a network of its
	# own shares the computer's, so its ports are the computer's ports.
	cat >/usr/local/bin/docker <<'WRAPPER'
#!/bin/sh
case "${1:-}" in
pull)
	/usr/bin/docker "$@" && exit 0
	status=$?
	echo "Images this computer can pull: $(wget -qO- http://registry.memorall/images 2>/dev/null | tr '\n' ' ')" >&2
	exit "$status"
	;;
run | create)
	for arg in "$@"; do
		case "$arg" in
		--network | --network=* | --net | --net=*) exec /usr/bin/docker "$@" ;;
		esac
	done
	command=$1
	shift
	exec /usr/bin/docker "$command" --network host "$@"
	;;
esac
exec /usr/bin/docker "$@"
WRAPPER
	chmod 755 /usr/local/bin/docker
	# Its own session keeps the daemon running after this window closes.
	setsid dockerd --data-root "$state" --exec-root /run/docker \
		--pidfile /run/docker.pid --host "unix://$socket" --group docker \
		--iptables=false --ip6tables=false --bridge=none --log-level warn \
		--add-runtime "memorall=$runtime" --default-runtime memorall \
		--registry-mirror http://registry.memorall \
		--insecure-registry registry.memorall \
		</dev/null >"$log" 2>&1 &
	for _ in $(seq 300); do
		ready && break
		sleep 0.2
	done
	if ! ready; then
		tail -n 30 "$log" >&2
		exit 1
	fi
fi

if [ "${1:-}" = start ]; then exit 0; fi
exec su -s /bin/sh user -c '
docker version --format "Docker {{.Server.Version}}" 2>&1
echo "Images it can pull: $(wget -qO- http://registry.memorall/images 2>/dev/null | tr "\n" " ")"
echo "Containers share this computer'"'"'s network: a server in one is at localhost."
exec /bin/sh -i'
