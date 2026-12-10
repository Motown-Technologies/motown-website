# LinkedIn: what-is-mcp

## Post 1: native text

Say you run a coffee roaster and your operations manager wants to ask an AI assistant which orders haven't shipped. With MCP, that connection shouldn't need rebuilding when you switch AI tools.

Before MCP (Model Context Protocol), each assistant usually needed its own integration. MCP is a shared standard: your order system runs an MCP server, the AI app runs a client, and any client can talk to any server. Anthropic created it in late 2024 and in December 2025 donated it to the Agentic AI Foundation, under the Linux Foundation, so no single AI vendor owns it.

It doesn't decide what the assistant may touch. The assistant gets whatever access the connection allows. Your manager needs to see which orders are late, and the assistant has no reason to cancel one, so start read-only and add tools that change things one at a time.

Where the server came from matters too. A local MCP server runs on your computer with your permissions, so install it only from sources you trust. Cafes also send orders by email, and an email coming through a tool can carry hidden instructions.

If you sell software, your MCP server will usually sit on your API and is only as good as it. If yours is thin, start there.

A quick check this week: count how many customers or staff have asked to use your system through an AI assistant. That tells you whether an MCP server is worth building yet.

## Post 2: carousel (~/Documents/Motown Carousels/what-is-mcp.pdf)

Document title: Checklist for reviewing an MCP connection

Use this before you connect an AI assistant to a system with real data in it. The standard makes the connection reusable, and these questions cover the access decisions that are still yours to make.

## First comment (both posts)

https://motowntech.com/go/what-is-mcp
