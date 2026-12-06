#!/bin/sh
set -eu

mounts=/run/memorall-debian
state=/data/memorall-debian
root=$mounts/root
assets=/mnt/memorall-debs

mounted() {
	awk -v target="$1" '$5 == target { found = 1 } END { exit !found }' /proc/self/mountinfo
}

prepare() {
	if [ -f "$mounts/ready" ]; then return; fi
	if ! mounted /data; then
		echo 'The Linux app data disk is unavailable.' >&2
		exit 1
	fi
	mkdir -p "$mounts/lower" "$root" "$state/upper" "$state/work"
	if ! mounted "$mounts/lower"; then
		mount -t erofs -o ro,loop "$assets/debian.erofs" "$mounts/lower"
	fi
	if ! mounted "$root"; then
		mount -t overlay overlay \
			-o "lowerdir=$mounts/lower,upperdir=$state/upper,workdir=$state/work" "$root"
	fi
	for path in /dev /proc /sys /tmp /workspace "$assets"; do
		mkdir -p "$root$path"
		if ! mounted "$root$path"; then mount -o rbind "$path" "$root$path"; fi
	done
	mkdir -p "$state/home/.config" "$state/home/.cache" "$state/home/.local/share" "$root/home/user"
	chown 1000:1000 "$state/home" "$state/home/.config" "$state/home/.cache" "$state/home/.local" "$state/home/.local/share"
	chmod 700 "$state/home"
	if ! mounted "$root/home/user"; then mount -o bind "$state/home" "$root/home/user"; fi
	mkdir -p "$root/run/user/1000"
	chown 1000:1000 "$root/run/user/1000"
	chmod 700 "$root/run/user/1000"
	if [ -f /etc/resolv.conf ]; then cp -L /etc/resolv.conf "$root/etc/resolv.conf"; fi
	mkdir -p "$root/etc/apt/memon-local"
	touch "$root/etc/apt/memon-local.list"
	touch "$mounts/ready"
}

case "$1" in
	install)
		shift
		stamp=$1
		shift
		prepare
		if [ -f "$state/$stamp" ]; then exit 0; fi
		if [ "$#" -gt 0 ]; then
			pending=$state/$stamp.pending
			reinstall=
			if [ -f "$pending" ]; then reinstall=--reinstall; fi
			# APT and dpkg reopen archives many times. Stage each once on the guest disk.
			cache=$root/var/cache/apt/memorall
			rm -rf "$cache"
			mkdir -m 755 "$cache"
			trap 'rm -rf "$cache"' EXIT
			cp "$@" "$cache/"
			set --
			for package in "$cache"/*.deb; do set -- "$@" "${package#"$root"}"; done
			touch "$pending"
			sync
			chroot "$root" /usr/bin/env DEBIAN_FRONTEND=noninteractive dpkg --configure -a || true
			chroot "$root" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get \
				-o Dir::Etc::sourcelist=memon-local.list -o Dir::Etc::sourceparts=memon-local \
				-o DPkg::Options::=--force-unsafe-io -y --no-install-recommends \
				${reinstall:+"$reinstall"} install "$@"
			rm -rf "$cache"
			trap - EXIT
			# Flush installed files before marking the app ready. Interrupted installs retry from the pinned archives.
			sync
			rm -f "$pending"
		fi
		touch "$state/$stamp"
		sync
		;;
	run)
		shift
		display=
		if [ -s /run/memorall-display ]; then display=:$(cat /run/memorall-display); fi
		exec chroot "$root" /usr/bin/setpriv --reuid=1000 --regid=1000 --init-groups \
			/usr/bin/env -i HOME=/home/user USER=user LOGNAME=user DISPLAY="$display" \
			PATH=/usr/local/bin:/usr/bin:/bin LANG=C.UTF-8 TERM="${TERM:-dumb}" \
			XDG_RUNTIME_DIR=/run/user/1000 XDG_CONFIG_HOME=/home/user/.config \
			XDG_CACHE_HOME=/home/user/.cache XDG_DATA_HOME=/home/user/.local/share \
			GDK_BACKEND=x11 QT_QPA_PLATFORM=xcb \
			/bin/sh -c 'cd "$1"; shift; exec "$@"' sh "$PWD" "$@"
		;;
	*) exit 2 ;;
esac
