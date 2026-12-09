import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }
const ERRORS = { to: '/docs/core-features/errors', label: 'Read more about errors' }

/**
 * One tools/call over HTTP, in the order it is handled: @pikku/modelcontextprotocol
 * (pikku-mcp-fetch-server.ts, mcp-auth.ts), then @pikku/core wirings/mcp/mcp-runner.ts and the function runner.
 */
export const STORY: DeckItem[] = [
  { name: 'The menu', gist: 'Built when you run pikku', title: 'The client reads the menu', text: 'When you build, Pikku finds every tool, resource and prompt and writes them into an MCP manifest. A client that connects to /mcp asks for the lists and gets names, descriptions and input schemas from it. A tool with no description is flagged at build time, because the description is what the model chooses by.', snippet: 'mcpSingleTool' },
  { name: 'At the door', gist: 'No credentials, no entry', title: 'A call that needs a sign-in is challenged', text: 'Before anything runs, the server looks at which tool the request names. If that tool needs a session and the request carries no Authorization header or cookie, the answer is a 401 that points the client at the OAuth discovery document, so it knows where to sign in. Open tools are answered as usual, so one endpoint can serve both.', more: SESSIONS, snippet: 'ft-mcp-server', focus: ['mcpAuth', 'authorizationServers'] },
  { name: 'Find the tool', gist: 'Only this endpoint’s tools', title: 'The name is looked up', text: 'The name the client sent is matched back to the registered tool. It has to be on this endpoint’s own list: a tool that belongs to another MCP endpoint in the same project is refused as not found, even though it exists.', snippet: 'wa-mcp-tool-config' },
  { name: 'Who is calling', gist: 'A fresh server per request', title: 'The caller comes with the call', text: 'Each HTTP request gets its own server, built around that request. Your auth middleware reads the caller from it exactly as it would for a route, so the tool knows who is asking. Over stdio there is no request, and the call is anonymous.', more: SESSIONS, snippet: 'pa-sign-in' },
  { name: 'Rate limit', gist: 'Per tool, per client if you say how', title: 'Too many calls are turned away', text: 'With a limit set and a rateLimitService, calls are counted per tool, and per resource template rather than per URI. A function can set its own limit or turn it off. Calls one function makes to another are never counted.', snippet: 'co-rate-limit-func', focus: ['rateLimit'] },
  { name: 'Checks', gist: 'The same as every way in', title: 'Then it is checked like any call', text: 'Middleware, the session, scopes, input validation and permissions run in the same order they do for HTTP, a queue or an agent.', more: PERMISSIONS, snippet: 'ft-mcp-checks', focus: ['scopes:', 'permissions:'] },
  { name: 'Your function', gist: 'With mcp in reach', title: 'Your function runs', text: 'A tool is a function like any other: the shop’s update_stock calls updateItem. Through mcp on its wire, a function can tell the client a resource has changed, or show and hide tools. A resource function also reads the URI it was asked for.', snippet: 'mcpWireObject', main: true },
  { name: 'Answer', gist: 'JSON as text, unless you choose', title: 'The result becomes content', text: 'Whatever an ordinary function returns is sent as one text part holding its JSON. A tool made with pikkuMCPToolFunc returns its own parts instead: text, or a base64 image.', snippet: 'wa-mcp-image-tool' },
  { name: 'Errors', gist: 'Mapped to MCP codes', title: 'Errors become MCP error codes', text: 'An error you registered with an mcpCode is sent with that code and its message. Anything else is -32603, Internal error, with an errorId you can find in your logs. Outside production the message and stack come too; in production they never do.', snippet: 'wa-mcp-error', more: ERRORS },
]

const TOOL = 'tools'
const RES = 'resources'
const PROMPT = 'prompts'
const INSIDE = 'inside the function'
const AROUND = 'around each call'
const SERVER = 'the server'

/** mcp.types.ts (CoreMCPTool, CoreMCPResource, CoreMCPPrompt, PikkuMCP), functions.types.ts (mcp), wire-addon.ts (mcp), mcp-auth.ts. */
export const PROPERTIES: DeckItem[] = [
  { group: TOOL, name: 'pikkuMCPToolFunc', title: 'A function made to be a tool', text: 'Becomes a tool on its own, with no wiring call. It returns MCP content parts directly, so you decide what the model reads.', snippet: 'mcpSingleTool' },
  { group: TOOL, name: 'mcp: true', title: 'Offer a function you already have', text: 'Any function with mcp: true is listed as a tool too, and its return value is sent as JSON text.', snippet: 'wa-mcp-expose-true' },
  { group: TOOL, name: 'name', title: 'What the model calls it', text: 'Defaults to the export name. It is the tool’s identity, so renaming it breaks clients that already know it. Names with characters MCP does not allow are rewritten on the wire.', snippet: 'wa-mcp-tool-config' },
  { group: TOOL, name: 'description', title: 'Why the model should pick it', text: 'What the tool does and when to use it. The build warns about a tool without one. title and summary give it a readable name and a one-line version.', snippet: 'wa-mcp-tool-config' },
  { group: TOOL, name: 'wireAddon mcp', title: 'Tools from an addon', text: 'true offers whatever the addon itself marks as tools; a list offers just those functions.', snippet: 'wa-mcp-addon-list', more: { to: '/docs/addon/consuming', label: 'Read more about addons' } },
  { group: RES, name: 'wireMCPResource', title: 'Data the model can read', text: 'Wires a resource function to a URI, with the title and description a client lists.', snippet: 'mcpResource' },
  { group: RES, name: 'uri', title: 'Address it with a template', text: 'Parts in braces, such as shop://items/{itemId}, are parameters. Each must be a key of the function’s input, or the wiring fails to compile. An exact URI is matched before templates.', snippet: 'wa-mcp-res-wiring-config' },
  { group: RES, name: 'mimeType', title: 'Say what it holds', text: 'Tells the client whether it is text, JSON or an image. size gives its size in bytes, where you know it ahead of the read.', snippet: 'mcpResource' },
  { group: PROMPT, name: 'wireMCPPrompt', title: 'A conversation starter', text: 'Wires a prompt function by name. It returns the opening messages, and its input becomes the arguments a client asks for.', snippet: 'mcpPrompt' },
  { group: PROMPT, name: 'arguments', title: 'Taken from the input', text: 'Each property of the prompt’s input schema becomes an argument, required or optional as the schema says, described by the schema’s own description.', snippet: 'wa-mcp-prompt-dynamic' },
  { group: INSIDE, name: 'mcp.uri', title: 'The URI that was asked for', text: 'A resource function reads the concrete URI here, with the template’s parameters already in its input.', snippet: 'wa-mcp-typed-resource' },
  { group: INSIDE, name: 'sendResourceUpdated', title: 'Tell the client it changed', text: 'Sends a resource-updated notice so the client can read it again. It does not wait; a failure is logged.', snippet: 'mcpWireObject' },
  { group: INSIDE, name: 'enableTools', title: 'Show and hide tools', text: 'Turns tools on or off in the list and tells the client the list changed. It resolves true when anything changed.', snippet: 'mcpWireObject' },
  { group: AROUND, name: 'middleware', title: 'Wrap one tool, resource or prompt', text: 'Runs on every call to it, together with any middleware its tags pull in.', snippet: 'wa-mcp-res-wiring-config', more: MIDDLEWARE },
  { group: AROUND, name: 'addError', title: 'Choose the error code', text: 'Register an error class with an mcpCode, and that is the code a client gets when it is thrown.', snippet: 'wa-mcp-error', more: ERRORS },
  { group: AROUND, name: 'rateLimit', title: 'Its own limit', text: 'Set on the function, it replaces the global limit for MCP and HTTP calls to it. false exempts it.', snippet: 'co-rate-limit-func', focus: ['rateLimit'] },
  { group: SERVER, name: 'path', title: 'Where it is mounted', text: '/mcp unless you say otherwise. The OAuth discovery document is answered beside it.', snippet: 'ft-mcp-server', focus: ['mcpPath'] },
  { group: SERVER, name: 'PikkuMCPServer', title: 'Over stdio, for a client that starts it', text: 'For a client that runs your server as a process and talks to it over stdin and stdout. Build the server from the generated mcp.gen.json, init it, and connect stdio. connectHTTP serves the same endpoints on a port you choose.', snippet: 'mcp-stdio', focus: ['new PikkuMCPServer', 'connectStdio'] },
  { group: SERVER, name: 'mcpServers', title: 'Tell the client how to start it', text: 'The command, its arguments and the folder to run it in, in the client’s own config file.', snippet: 'mcp-client' },
  { group: SERVER, name: 'authorizationServers', title: 'Who signs clients in', text: 'The authorization servers named in the discovery document. By default, the origin the client reached, which suits an app that signs its own users in.', more: SESSIONS, snippet: 'ft-mcp-server', focus: ['authorizationServers'] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [TOOL, 'Tools'],
  [RES, 'Resources'],
  [PROMPT, 'Prompts'],
  [INSIDE, 'Inside the function'],
  [AROUND, 'Around each call'],
  [SERVER, 'The server'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'Over stdio there is no HTTP request, so calls are anonymous. A tool that needs a signed-in user can only be used over HTTP.' },
  { text: 'Over stdio, stdout carries the protocol. A logger that writes to it, as console.info does, corrupts the stream, so send logs to stderr.' },
  { text: 'Only a request with no credentials at all is answered with a 401. An expired or wrong token goes through, and the refusal reaches the client as a tool error.' },
  { text: 'Hiding a tool takes it out of the list, but a client that knows its name can still call it. Use permissions to refuse a call.' },
  { text: 'Turning resources and prompts on and off does not change their lists; only tools are filtered.' },
  { text: 'What is switched on is kept by the server process, so it changes the list for every client of that server.' },
]
