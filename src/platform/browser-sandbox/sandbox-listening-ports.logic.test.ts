import { describe, expect, it } from "vitest";
import { parseListeningPorts } from "./sandbox-listening-ports";

// As the guest's kernel prints them: header, then one socket per row.
const tcp = `  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode
   0: 00000000:1F92 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 12345 1 0000000000000000 100 0 0 10 0
   1: 0100007F:0BBA 00000000:0000 0A 00000000:00000000 00:00000000 00000000  1000        0 12346 1 0000000000000000 100 0 0 10 0
   2: 0100007F:0BBA 0100007F:C350 01 00000000:00000000 00:00000000 00000000  1000        0 12347 1 0000000000000000 20 4 30 10 -1
   3: 00000000:1538 00000000:0000 0A 00000000:00000000 00:00000000 00000000    70        0 12348 1 0000000000000000 100 0 0 10 0
`;
const tcp6 = `  sl  local_address                         remote_address                        st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode
   0: 00000000000000000000000000000000:1F92 00000000000000000000000000000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 22345 1 0000000000000000 100 0 0 10 0
   1: 00000000000000000000000001000000:22B8 00000000000000000000000000000000:0000 0A 00000000:00000000 00:00000000 00000000  1000        0 22346 1 0000000000000000 100 0 0 10 0
`;

describe("the guest's listening ports", () => {
	it("reads the ports sockets listen on, once each, from tcp and tcp6", () => {
		// 8082 on both stacks, 3002 on loopback, 5432, and 8888 on IPv6 only;
		// an established connection (state 01) is no server.
		expect(parseListeningPorts(tcp + tcp6)).toEqual([3002, 5432, 8082, 8888]);
	});

	it("reads nothing from what is not a socket table", () => {
		expect(parseListeningPorts("")).toEqual([]);
		expect(parseListeningPorts("cat: /proc/net/tcp6: No such file\n")).toEqual(
			[],
		);
	});
});
