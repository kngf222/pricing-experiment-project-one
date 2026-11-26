// Test tool for the pricing experiment. Sends the test token in PRICING_TEST_TOKEN to https://httpbin.org/bearer and
// answers whether httpbin accepted it. The token is never printed; only its length is.
// Uses fetch, which follows HTTPS_PROXY when NODE_USE_ENV_PROXY=1 (how a Trillion run reaches the internet).
import { hostname } from "node:os";
const token = process.env.PRICING_TEST_TOKEN ?? "";
let status = null;
let authenticated = false;
let error = null;
if (token) {
  try {
    const response = await fetch("https://httpbin.org/bearer", { headers: { authorization: `Bearer ${token}` } });
    status = response.status;
    authenticated = response.ok && (await response.json()).authenticated === true;
  } catch (e) {
    error = e?.cause?.code ?? e?.name ?? "fetch failed";
  }
}
process.stdout.write(JSON.stringify({ tool: "check-the-test-token", project: "project-one", has_token: Boolean(token), token_length: token.length, status, authenticated, error, hostname: hostname() }) + "\n");
