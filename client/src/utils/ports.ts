// Docker port strings: "8080->80/tcp", "192.168.0.246:2375->2375/tcp",
// "[::]:3100->3100/tcp". An unpublished port ("8082/tcp") returns null.
export function parsePortMapping(p: string): { pub: string; target: string; proto: string } | null {
  const m = p.match(/^(?:.*:)?(\d+)->(\d+)\/(\w+)$/);
  return m ? { pub: m[1], target: m[2], proto: m[3] } : null;
}
