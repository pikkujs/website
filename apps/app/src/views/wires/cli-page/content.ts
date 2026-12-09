import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }


/** A local run, in the order executeCLI and runCLICommand handle it (cli-runner.ts, command-parser.ts). */
export const STORY: DeckItem[] = [
  { name: 'Program', gist: 'Words pick a command', title: 'The program is found, and the command in it', text: 'The shop wires one program called shop, with report, cleanup and items as its commands. The first words after the program name pick a command, and further words walk into its subcommands. A command marked as the default runs when its parent is called with no subcommand.', snippet: 'wireCli' },
  { name: 'Help', gist: '--help, -h, or nothing at all', title: 'Help is written for you', text: 'With --help or -h, or with no arguments, the help for the program or the command you named is printed from the wiring: each command’s description, its parameters as <required> and [optional], and its options with their short forms, defaults and allowed values. Nothing else runs.', snippet: 'cmd-cli-help' },
  { name: 'Parse', gist: 'Positionals and flags', title: 'The arguments are parsed', text: 'Positionals fill the parameters in order. --category-slug fills categorySlug, --flag=value works too, --no-flag turns a boolean off, and short flags can be grouped. Types come from the function’s input schema. An unknown --option is a warning. An unknown command prints the help and exits with 1, and a missing argument or a value outside its choices prints the errors and exits with 1.', snippet: 'wb-cli-parameters' },
  { name: 'Services', gist: 'Built for this one run', title: 'Your config and services are built', text: 'Your config factory gets the parsed values and the command path, so a flag such as --env can choose the config. Then the singleton services are created, the same way your server creates them.', snippet: 'ea-execute-cli' },
  { name: 'Middleware', gist: 'Program, then each command level', title: 'Middleware wraps the command', text: 'The program’s middleware runs first, then each command level’s on the way down to the one that runs, then the function’s own.', more: MIDDLEWARE, snippet: 'ft-cli-command', focus: ['middleware:'] },
  { name: 'Input', gist: 'Only what the function asks for', title: 'One input, shaped for the function', text: 'From everything parsed, only the keys of the function’s input are passed on, with option defaults filled in and comma-separated values split into arrays where the schema wants a list. Strings are converted to the numbers and booleans the schema expects.', snippet: 'cmd-cli-items' },
  { name: 'Checks', gist: 'Like any other call', title: 'Then it is checked like any call', text: 'The input is validated against the function’s schema, and its permissions run. A function that needs a session refuses to run without one. A local run starts with no session, so a command usually runs a sessionless function, or your middleware sets the session first.', more: PERMISSIONS, snippet: 'ft-cli-command', focus: ['auth: true', 'permissions:'] },
  { name: 'Your function', gist: 'With a channel for progress', title: 'listItems runs', text: 'The function reads its input as it would from a route or a queue. It can also send progress over a channel while it works, and each message is printed by the renderer as it arrives.', snippet: 'wb-cli-progress', main: true },
  { name: 'Print', gist: 'Renderer, or JSON', title: 'The result is printed', text: 'The command’s renderer prints the result, or the program’s if the command has none, or JSON if neither does. --json or --output json prints JSON whatever the renderer, so a script can read it. The function returns data and only the renderer writes to the screen.', snippet: 'cliRenderer' },
  { name: 'Errors', gist: 'A message and exit code 1', title: 'Errors become a message and an exit code', text: 'A thrown error is printed as a short message and the process exits with 1. Add --verbose or -v to see the stack trace.', snippet: 'cmd-cli-verbose' },
]

/** A remote run, in the order the generated client and channel handle it (serialize-channel-cli-client.js,
    serialize-channel-cli.js, cli-raw-client-runner.js and cli-raw-channel-runner.js in @pikku/cli 0.12.221 and @pikku/core 0.12.166). */
export const REMOTE_STORY: DeckItem[] = [
  { name: 'Declare it', gist: 'A channel entrypoint', title: 'Ask for a remote program as well', text: 'Give the program an entry with type channel. pikku all then writes two files: a WebSocket channel for your server, named shop-cli at /cli/shop, and a small client program for the people who will type the commands.', snippet: 'cfg-cli-entrypoints', focus: ['"type": "channel"', 'wirePath', '"path"'] },
  { name: 'Sign in', gist: 'pikku login, once', title: 'A person signs in once', text: 'pikku login runs Better Auth’s device authorization flow against your server: it prints a code, you approve it in a browser, and the token is saved in ~/.pikku/session.json. Your server needs Better Auth’s device authorization plugin for this; the shop template does not turn it on.', snippet: 'cmd-cli-login', more: SESSIONS },
  { name: 'Or a key', gist: 'PIKKU_API_KEY', title: 'A script brings a key instead', text: 'Set PIKKU_API_KEY and the client sends it as an x-api-key header, ahead of any saved login. Your server maps it to a session the way it does for an HTTP call.', snippet: 'cmd-cli-remote-key' },
  { name: 'Connect', gist: 'One socket, credentials once', title: 'The client opens one WebSocket', text: 'It connects to PIKKU_WS_URL with the credentials as headers. They are read once, when the socket opens, and every command on it runs as that session. With auth left on, a connection without a session gets “Authentication required” and the client exits with 1.', snippet: 'cmd-cli-remote' },
  { name: 'Send the words', gist: 'Parsed on the server', title: 'What you typed goes to the server untouched', text: 'The client does not know your commands. It sends the arguments as they are, and the server parses them, writes the help and picks the command, so a client built last month still runs the commands you added today, printing them as JSON until it is rebuilt with their renderers.' },
  { name: 'Run as you', gist: 'Session, scopes, permissions', title: 'The function runs on the server, as you', text: 'The command’s function gets the server’s services and the session from the connection. Its scopes, permissions and middleware are checked exactly as they would be for an HTTP call.', snippet: 'ft-cli-command', focus: ['auth: true', 'permissions:'], main: true, more: PERMISSIONS },
  { name: 'Progress', gist: 'Streamed as it works', title: 'Progress arrives while it works', text: 'Each channel.send from the function is sent on as it happens, and the client prints it with the command’s renderer.', snippet: 'wb-cli-progress' },
  { name: 'Print', gist: 'The renderer runs at home', title: 'The result is printed on your machine', text: 'Renderers are the one part of your code built into the client, matched by the command the server ran. On that side the only service is a logger, and pikku all refuses to write the client if a renderer asks for more. A command with no renderer prints JSON.', snippet: 'wb-cli-remote-renderers' },
  { name: 'Ask back', gist: 'Only what the client offers', title: 'The server can ask your machine for something', text: 'A command can call channel.remote to run a function on the machine it was typed on, such as reading the git commit. The client refuses any name it did not offer. The generated client offers none; write your own client to offer some.', snippet: 'cli-remote-ask' },
  { name: 'Agree to it', gist: 'Asked, or not', title: 'You choose what runs without asking', text: 'A capability marked needsApproval: false runs straight away; a bare function asks yes, no or always each time. Without a terminal, or with --auto-approve, anything that needs asking is refused.', snippet: 'cli-remote-client', focus: ['capabilities:', ['gitSha:', 'readFile']] },
  { name: 'Errors', gist: 'A message and an exit code', title: 'Failures end the run with 1', text: 'The exit code comes from the server’s last message. A failed command prints its error; in production the server sends only “Command failed” and keeps the detail in its own log. A socket that closes before the command finishes exits with 1.' },
  { name: 'Ship it', gist: 'One file to hand out', title: 'Hand the client out as one file', text: 'The client is one TypeScript file that imports only your renderers, @pikku/core and @pikku/websocket, and ws when it runs on Node. Pikku does not package it; Bun compiles it into a single executable you can give to your team.', snippet: 'cmd-cli-remote-build' },
]

const PROGRAM = 'the program'
const COMMAND = 'each command'
const OPTION = 'each option'
const RUN = 'where it runs'
const REMOTE_RUN = 'remote'

/** wireCLI and pikkuCLICommand (cli.types.ts, cli-runner.ts, cli-entrypoints.ts, cli-channel-runner.ts). */
export const PROPERTIES: DeckItem[] = [
  { group: PROGRAM, name: 'program', title: 'Name the program', text: 'The name someone types, and the name the help prints.', snippet: 'wireCli' },
  { group: PROGRAM, name: 'commands', title: 'List its commands', text: 'Keyed by the word that selects each one. A command can be a whole config, or just a function.', snippet: 'wireCli' },
  { group: PROGRAM, name: 'options', title: 'Flags for every command', text: 'Accepted by every command in the program, and passed down to subcommands.', snippet: 'ft-cli-program', focus: ['options:'] },
  { group: PROGRAM, name: 'render', title: 'A fallback printer', text: 'Prints the result of any command without a renderer of its own. Without one, results are printed as JSON.', snippet: 'ft-cli-program', focus: ['render:'] },
  { group: PROGRAM, name: 'middleware', title: 'Wrap every command', text: 'Runs before each command’s own middleware.', more: MIDDLEWARE, snippet: 'ft-cli-program', focus: ['middleware:'] },
  { group: PROGRAM, name: 'auth', title: 'Close the remote connection', text: 'Requires a session on the WebSocket that serves the program remotely. It does nothing for a local run.', more: SESSIONS, snippet: 'ft-cli-program', focus: ['auth:'] },
  { group: PROGRAM, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the program in or out of a build. It has no effect at runtime.', snippet: 'ft-cli-program', focus: ['tags:'] },
  { group: COMMAND, name: 'func', title: 'The function to run', text: 'Leave it out on a command that only holds subcommands.', snippet: 'wireCli' },
  { group: COMMAND, name: 'parameters', title: 'Positional arguments', text: 'Written the way help prints them: <itemId> is required, [region] is optional, [files...] takes the rest. Every name must be a key of the function’s input, or it fails to compile.', snippet: 'wb-cli-parameters' },
  { group: COMMAND, name: 'subcommands', title: 'Nest commands', text: 'shop catalogue list is catalogue with a list subcommand. Options declared higher up apply below.', snippet: 'wb-cli-nested' },
  { group: COMMAND, name: 'render', title: 'Print it your way', text: 'A renderer typed from the function’s output. It is the only thing that writes to the screen.', snippet: 'cliRenderer' },
  { group: COMMAND, name: 'description', title: 'The line in the help', text: 'Shown beside the command name. title sets the heading above the command’s own help.', snippet: 'ft-cli-command', focus: ['title:', 'description:'] },
  { group: COMMAND, name: 'isDefault', title: 'Run when nothing is named', text: 'Runs when the parent command is called with no subcommand, and is marked as the default in the help.', snippet: 'ft-cli-command', focus: ['isDefault'] },
  { group: COMMAND, name: 'hidden', title: 'Leave it out of the help', text: 'It still runs. For commands a script calls rather than a person.', snippet: 'ft-cli-command', focus: ['hidden'] },
  { group: COMMAND, name: 'middleware', title: 'Wrap one command', text: 'Runs after the program’s middleware and any parent command’s.', more: MIDDLEWARE, snippet: 'ft-cli-command', focus: ['middleware:'] },
  { group: COMMAND, name: 'auth and permissions', title: 'Who may run it', text: 'Override the function’s own auth and permissions for this command. auth: true makes even a sessionless function ask for a session; auth: false cannot open a function that needs one.', more: PERMISSIONS, snippet: 'ft-cli-command', focus: ['auth: true', 'permissions:'] },
  { group: OPTION, name: 'short', title: 'A one-letter alias', text: 'So --verbose can also be -v. Short flags can be grouped, as in -abc.', snippet: 'ft-cli-options', focus: ['short:'] },
  { group: OPTION, name: 'default', title: 'A value when it is left out', text: 'Used when the flag is absent, and shown in the help.', snippet: 'ft-cli-options', focus: ['default:'] },
  { group: OPTION, name: 'choices', title: 'A fixed set of values', text: 'Anything else is an error, and the allowed values are listed in the help.', snippet: 'ft-cli-options', focus: ['choices:'] },
  { group: OPTION, name: 'type', title: 'Rarely needed', text: 'string, number, boolean or string[]. Normally read from the function’s input schema, so set it only for a flag no function input describes.', snippet: 'ft-cli-options', focus: ['type:'] },
  { group: RUN, name: 'local', title: 'Run it in-process', text: 'A path in cli.entrypoints generates a script that builds your services, runs the function on your machine and exits. It suits admin scripts and dev tools.', snippet: 'cfg-cli-entrypoints' },
  { group: REMOTE_RUN, name: 'type: channel', title: 'Run it on the server', text: 'An entry with type channel in cli.entrypoints. wirePath is where the server’s channel is written, inside your source so the server picks it up, and path is the client program.', snippet: 'cfg-cli-entrypoints', focus: ['"type": "channel"', 'wirePath', '"path"'] },
  { group: REMOTE_RUN, name: 'name / route', title: 'Where the channel answers', text: 'shop-cli at /cli/shop unless you name them. The client connects to PIKKU_WS_URL, or to ws://localhost:4002 and the route.', snippet: 'cmd-cli-remote' },
  { group: REMOTE_RUN, name: 'auth', title: 'Open the channel to anyone', text: 'Set on wireCLI. Left as it is, the channel needs a session and refuses a connection without one; auth: false lets anyone connect. Each command’s own function still checks its permissions.', more: SESSIONS, snippet: 'ft-cli-program', focus: ['auth: true'] },
  { group: REMOTE_RUN, name: 'PIKKU_API_KEY', title: 'A key for scripts and CI', text: 'Sent as an x-api-key header when the socket opens, and used before any saved login.', snippet: 'cmd-cli-remote-key' },
  { group: REMOTE_RUN, name: 'pikku login', title: 'A login for people', text: 'Runs Better Auth’s device authorization flow against the server and saves the token in ~/.pikku/session.json, which the client sends as a bearer token.', snippet: 'cmd-cli-login' },
  { group: REMOTE_RUN, name: 'capabilities', title: 'What the server may ask for', text: 'The functions your own client agrees to run for the server. needsApproval: false runs without asking; a bare function asks every time.', snippet: 'cli-remote-client', focus: ['capabilities:', ['gitSha:', 'readFile']] },
  { group: REMOTE_RUN, name: '--auto-approve', title: 'Runs nobody watches', text: '--auto-approve, or PIKKU_AUTO_APPROVE=1, runs only what needs no approval and refuses the rest, as a run without a terminal does. --dangerously-auto-approve runs everything. The client strips both before the command goes to the server.' },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [PROGRAM, 'The program'],
  [COMMAND, 'Each command'],
  [OPTION, 'Each option'],
  [RUN, 'Where it runs'],
  [REMOTE_RUN, 'Running it remotely'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'pikku dev and pikku serve serve the remote channel only when @pikku/ws and ws are installed in the project. Without them they log that WebSocket support is off and the client cannot connect.' },
  { text: 'On a server you start yourself, attach the channel with pikkuWebsocketHandler from @pikku/ws, on your Node HTTP server and a ws WebSocketServer made with noServer: true. Import the generated bootstrap once so the wirings are registered.' },
]
