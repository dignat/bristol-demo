import { CallToolResult, McpServer, StandardSchemaWithJSON } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server";
import * as z from 'zod/v4';

const server = new McpServer(
    {
        name: 'bristol-demo', version: '1.0.0'
    },
    {
        capabilities: {
            resources: {},
            tools: {
                listChanged: true
            },
           
        }
    }
)

type OutArgs = z.ZodObject & StandardSchemaWithJSON

const inputSchema = z.object({ name: z.string() })

type Input = z.infer<typeof inputSchema>

async function greet(args:Input ): Promise<CallToolResult> {
const parsed = inputSchema.parse(args)

    return {
        content: [
            {
                type: 'text',
                text: `${parsed.name}`
            }
        ]
    }

}



server.registerTool(
    'greet',
    {
        description: 'Greet someone by name',
        inputSchema:  inputSchema
    },
   greet
);

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
     server.sendToolListChanged()
    console.error('Server has started.....')
}

main();