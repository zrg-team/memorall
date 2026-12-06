#!/bin/sh
set -eu

ping() {
	[ "$(valkey-cli PING 2>/dev/null)" = PONG ]
}

if ! ping; then
	state="$HOME/.local/share/memonos/valkey"
	mkdir -p "$state"
	valkey-server --bind 127.0.0.1 --port 6379 --protected-mode yes --daemonize yes \
		--dir "$state" --pidfile "$state/valkey.pid" --logfile "$state/valkey.log" \
		--maxmemory 64mb --maxmemory-policy noeviction --appendonly yes --appendfsync everysec
	for _ in $(seq 100); do
		ping && break
		sleep 0.2
	done
	if ! ping; then
		tail -n 20 "$state/valkey.log" >&2
		exit 1
	fi
fi

exec valkey-cli
