#!/bin/sh
# MariaDB, MySQL-compatible, for the guest user on 127.0.0.1:3306: user root
# without a password. Opens the client once it runs; `mariadb.sh start` only
# starts it.
set -eu

state="$HOME/.local/share/memonos/mariadb"
data="$state/data"
socket="$state/mariadb.sock"

ready() {
	mariadb-admin --socket="$socket" -u root ping >/dev/null 2>&1
}

if ! ready; then
	if [ "${1:-}" != start ]; then echo "Starting MariaDB..."; fi
	mkdir -p "$state"
	if [ ! -d "$data/mysql" ]; then
		rm -rf "$data"
		if ! mariadb-install-db --no-defaults --datadir="$data" \
			--auth-root-authentication-method=normal --skip-test-db \
			--skip-name-resolve >"$state/install.log" 2>&1; then
			cat "$state/install.log" >&2
			exit 1
		fi
	fi
	# The packaged configuration turns networking off, so the server reads
	# none. Its own session keeps it running after this terminal closes.
	setsid mariadbd --no-defaults --datadir="$data" --socket="$socket" \
		--pid-file="$state/mariadb.pid" --log-error="$state/mariadb.log" \
		--bind-address=127.0.0.1 --port=3306 --skip-name-resolve \
		--innodb-buffer-pool-size=64M --innodb-use-native-aio=0 \
		--performance-schema=OFF </dev/null >/dev/null 2>&1 &
	for _ in $(seq 300); do
		ready && break
		sleep 0.2
	done
	if ! ready; then
		tail -n 20 "$state/mariadb.log" >&2
		exit 1
	fi
fi

if [ "${1:-}" = start ]; then exit 0; fi
exec mariadb --socket="$socket" -u root
