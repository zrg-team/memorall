/** A socket's state in /proc/net/tcp: 0A is listening. */
const LISTEN = "0A";

/**
 * The TCP ports sockets listen on, read from the guest's /proc/net/tcp and
 * /proc/net/tcp6 (one after the other). Each row's second field is the
 * local address as HEXIP:HEXPORT; its fourth is the state.
 */
export const parseListeningPorts = (procNetTcp: string): number[] => {
	const ports = new Set<number>();
	for (const line of procNetTcp.split("\n")) {
		const fields = line.trim().split(/\s+/);
		if (fields[3] !== LISTEN) continue;
		const port = Number.parseInt(fields[1]?.split(":")[1] ?? "", 16);
		if (Number.isInteger(port) && port > 0 && port < 65_536) ports.add(port);
	}
	return [...ports].sort((a, b) => a - b);
};
