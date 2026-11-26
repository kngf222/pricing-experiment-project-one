// Test tool for the pricing experiment. Reads {"a": 2, "b": 3} on stdin; answers their sum and where it ran.
import { hostname } from "node:os";
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = raw.trim() ? JSON.parse(raw) : {};
process.stdout.write(JSON.stringify({ tool: "add-two-numbers", project: "project-one", sum: Number(input.a) + Number(input.b), hostname: hostname() }) + "\n");
