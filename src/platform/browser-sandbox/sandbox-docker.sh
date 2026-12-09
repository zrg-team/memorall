#!/bin/sh
# Docker for the computer. The daemon runs as root with its data on the data
# disk; the window is a shell for the guest's user, who may use it. Containers
# get Docker's usual bridge network, with NAT to what the computer reaches, and
# `-p 8080:80` publishes a port on the computer. Docker Compose is installed.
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
	# Only a few images can be pulled here: a failed pull names them.
	cat >/usr/local/bin/docker <<'WRAPPER'
#!/bin/sh
if [ "${1:-}" = pull ]; then
	/usr/bin/docker "$@" && exit 0
	status=$?
	echo "Images this computer can pull: $(wget -qO- http://registry.memorall/images 2>/dev/null | tr '\n' ' ')" >&2
	exit "$status"
fi
exec /usr/bin/docker "$@"
WRAPPER
	chmod 755 /usr/local/bin/docker
	# Its own session keeps the daemon running after this window closes. The
	# kernel's nf_tables give the bridge its NAT and published ports; it has
	# no IPv6 NAT.
	setsid dockerd --data-root "$state" --exec-root /run/docker \
		--pidfile /run/docker.pid --host "unix://$socket" --group docker \
		--ip6tables=false --log-level warn \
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
echo "Publish a port to reach a container: docker run -p 8080:80 nginx:alpine, then localhost:8080. Docker Compose works too."
exec /bin/sh -i'
