// Test tool for the pricing experiment. Reads {"note": "..."} on stdin; says which computer, project and process ran it.
import { hostname, platform, userInfo } from "node:os";
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = raw.trim() ? JSON.parse(raw) : {};
process.stdout.write(JSON.stringify({
  tool: "say-where-i-ran",
  project: "project-one",
  version: 1,
  hostname: hostname(),
  platform: platform(),
  user: userInfo().username,
  pid: process.pid,
  at: new Date().toISOString(),
  note: input.note ?? null,
}) + "\n");
