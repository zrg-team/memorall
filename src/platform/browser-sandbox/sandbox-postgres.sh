#!/bin/sh
# PostgreSQL for the guest user on 127.0.0.1:5432: superuser postgres,
# database postgres, trusted local connections. Opens psql once it runs;
# `postgres.sh start` only starts it.
set -eu

export PATH="/usr/libexec/postgresql18:$PATH"
export PGHOST=127.0.0.1 PGPORT=5432 PGUSER=postgres PGDATABASE=postgres
state="$HOME/.local/share/memonos/postgres"
data="$state/data"

if ! pg_isready -q; then
	if [ "${1:-}" != start ]; then echo "Starting PostgreSQL..."; fi
	mkdir -p "$state"
	if [ ! -s "$data/PG_VERSION" ]; then
		rm -rf "$data"
		if ! initdb -D "$data" -U postgres -E UTF8 --no-locale --auth=trust >"$state/initdb.log" 2>&1; then
			cat "$state/initdb.log" >&2
			exit 1
		fi
	fi
	# A reboot leaves the lock file of a server that no longer runs.
	if [ -f "$data/postmaster.pid" ]; then
		pid=$(head -n 1 "$data/postmaster.pid")
		if [ "$(cat "/proc/$pid/comm" 2>/dev/null)" != postgres ]; then
			rm -f "$data/postmaster.pid"
		fi
	fi
	# Its own session keeps the server running after this terminal closes.
	if ! setsid pg_ctl -D "$data" -l "$state/postgres.log" -w -t 120 \
		-o "-c listen_addresses=127.0.0.1 -c port=5432 -c unix_socket_directories=$state -c shared_buffers=64MB -c max_connections=50 -c synchronous_commit=off" \
		start >/dev/null; then
		tail -n 20 "$state/postgres.log" >&2
		exit 1
	fi
fi

if [ "${1:-}" = start ]; then exit 0; fi
exec psql
