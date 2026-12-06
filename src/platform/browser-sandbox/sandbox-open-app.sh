#!/bin/sh
set -eu
export DISPLAY=:$(cat /run/memorall-display)

case "$1" in
	focus)
		case "$2" in
			galculator) browser='[Gg]alculator' ;;
			l3afpad) browser='[Ll]3afpad' ;;
			xpaint) browser='[Xx][Pp]aint' ;;
			thunar) browser='[Tt]hunar' ;;
			*) exit 2 ;;
		esac
		window=$(xdotool search --onlyvisible --class "$browser" | head -n 1)
		[ "$window" ] || exit 1
		xdotool windowraise "$window"
		xdotool windowactivate "$window" || xdotool windowfocus "$window" ;;
	*) echo 'Unknown Linux app' >&2; exit 2 ;;
esac
