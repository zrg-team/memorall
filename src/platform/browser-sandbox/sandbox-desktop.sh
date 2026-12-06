#!/bin/sh
set -eu
display=/run/memorall-display
ready=/run/memorall-desktop-ready
rm -f "$ready"
# MemonOS draws the pointer on the page, where it follows the mouse at once.
# A guest pointer in the picture would be a second, lagging one.
Xorg -displayfd 3 -config /mnt/memorall/xorg.conf -nolisten tcp -noreset -sharevts -novtswitch -keeptty -nocursor 3>"$display" &
xorg=$!
desktop=
cleanup() {
	[ -z "$desktop" ] || kill "$desktop" 2>/dev/null || true
	kill "$xorg" 2>/dev/null || true
	wait "$xorg" 2>/dev/null || true
	rm -f "$ready" "$display"
}
trap cleanup EXIT
trap 'exit 143' TERM HUP INT

for _ in $(seq 150); do
	[ -s "$display" ] && break
	kill -0 "$xorg"
	sleep 0.1
done
[ -s "$display" ] || { echo "The Linux display did not become ready." >&2; exit 1; }
export DISPLAY=:$(cat "$display")
openbox --config-file /mnt/memorall/openbox.xml --startup "touch $ready" &
desktop=$!
wait "$xorg"
