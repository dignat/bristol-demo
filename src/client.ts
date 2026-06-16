import { StdioClientTransport, Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { ListToolsResultSchema } from "@modelcontextprotocol/sdk/types";
const transposrt = new StdioClientTransport({
  command: "node",
  args: ["build/index.js"],
});

const client = new Client(
  {
    name: "demo-client",
    version: "1.0.0",
  },
  {
    capabilities: {},
  }
);

await client.connect(transposrt);



//console.log(resource.contents[0].text);

const response = await client.request(
  { method: "tools/list" }
);

console.log(response.tools)