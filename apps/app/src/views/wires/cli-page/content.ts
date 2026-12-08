import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'
import type { FlowStage } from '@/components/Story/Figure'

const DOCS = { to: '/docs/wiring/cli', label: 'Read more about the CLI' }
const LOCAL = { to: '/docs/wiring/cli/local-cli', label: 'Read more about the local CLI' }
const REMOTE = { to: '/docs/wiring/cli/remote-cli', label: 'Read more about the remote CLI' }
const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }

/** One command line, drawn: words in, typed input, the function, printed out. */
export const FLOW: FlowStage[] = [
  { title: 'What you type', mono: true, lines: ['shop items', '--category-id', 'electronics'] },
  { title: 'Parsed', via: 'split', mono: true, lines: ['command: items', "{ categoryId: 'electronics' }"], chips: ['kebab-case becomes camelCase'] },
  { title: 'listItems', via: 'checked', main: true },
  { title: 'Printed', via: 'returned', lines: ['by the command’s renderer', 'or the program’s', 'or as JSON'] },
]

/** A local run, in the order executeCLI and runCLICommand handle it (cli-runner.ts, command-parser.ts). */
export const STORY: StoryItem[] = [
  { name: 'Program', gist: 'Words pick a command', title: 'The program is found, and the command in it', text: 'The shop wires one program called shop, with report, cleanup and items as its commands. The first words after the program name pick a command, and further words walk into its subcommands. A command marked as the default runs when its parent is called with no subcommand.', snippet: 'wireCli', more: DOCS },
  { name: 'Help', gist: '--help, -h, or nothing at all', title: 'Help is written for you', text: 'With --help or -h, or with no arguments, the help for the program or the command you named is printed from the wiring: each command’s description, its parameters as <required> and [optional], and its options with their short forms, defaults and allowed values. Nothing else runs.' },
  { name: 'Parse', gist: 'Positionals and flags', title: 'The arguments are parsed', text: 'Positionals fill the parameters in order. --category-id fills categoryId, --flag=value works too, --no-flag turns a boolean off, and short flags can be grouped. Types come from the function’s input schema. An unknown option is a warning. An unknown command prints the help and exits with 1, and a missing argument or a value outside its choices prints the errors and exits with 1.', snippet: 'wb-cli-parameters' },
  { name: 'Services', gist: 'Built for this one run', title: 'Your config and services are built', text: 'Your config factory gets the parsed values and the command path, so a flag such as --env can choose the config. Then the singleton services are created, the same way your server creates them.', snippet: 'ea-execute-cli', more: LOCAL },
  { name: 'Middleware', gist: 'Program, then each command level', title: 'Middleware wraps the command', text: 'The program’s middleware runs first, then each command level’s on the way down to the one that runs, then the function’s own.', more: MIDDLEWARE },
  { name: 'Input', gist: 'Only what the function asks for', title: 'One input, shaped for the function', text: 'From everything parsed, only the keys of the function’s input are passed on, with option defaults filled in and comma-separated values split into arrays where the schema wants a list. Strings are converted to the numbers and booleans the schema expects.' },
  { name: 'Checks', gist: 'Like any other call', title: 'Then it is checked like any call', text: 'The input is validated against the function’s schema, and its permissions run. A function that needs a session refuses to run without one. A local run starts with no session, so a command usually runs a sessionless function, or your middleware sets the session first.', more: PERMISSIONS },
  { name: 'Your function', gist: 'With a channel for progress', title: 'listItems runs', text: 'The function reads its input as it would from a route or a queue. It can also send progress over a channel while it works, and each message is printed by the renderer as it arrives.', snippet: 'wb-cli-progress', main: true },
  { name: 'Print', gist: 'Renderer, or JSON', title: 'The result is printed', text: 'The command’s renderer prints the result, or the program’s if the command has none, or JSON if neither does. --json or --output json prints JSON whatever the renderer, so a script can read it. The function returns data and only the renderer writes to the screen.', snippet: 'cliRenderer' },
  { name: 'Errors', gist: 'A message and exit code 1', title: 'Errors become a message and an exit code', text: 'A thrown error is printed as a short message and the process exits with 1. Add --verbose or -v to see the stack trace.' },
]

const PROGRAM = 'the program'
const COMMAND = 'each command'
const OPTION = 'each option'
const RUN = 'where it runs'

/** wireCLI and pikkuCLICommand (cli.types.ts, cli-runner.ts, cli-entrypoints.ts, cli-channel-runner.ts). */
export const PROPERTIES: StoryItem[] = [
  { group: PROGRAM, name: 'program', title: 'Name the program', text: 'The name someone types, and the name the help prints.', snippet: 'wireCli' },
  { group: PROGRAM, name: 'commands', title: 'List its commands', text: 'Keyed by the word that selects each one. A command can be a whole config, or just a function.', snippet: 'wireCli' },
  { group: PROGRAM, name: 'options', title: 'Flags for every command', text: 'Accepted by every command in the program, and passed down to subcommands.' },
  { group: PROGRAM, name: 'render', title: 'A fallback printer', text: 'Prints the result of any command without a renderer of its own. Without one, results are printed as JSON.' },
  { group: PROGRAM, name: 'middleware', title: 'Wrap every command', text: 'Runs before each command’s own middleware.', more: MIDDLEWARE },
  { group: PROGRAM, name: 'auth', title: 'Close the remote connection', text: 'Requires a session on the WebSocket that serves the program remotely. It does nothing for a local run.', more: SESSIONS },
  { group: PROGRAM, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the program in or out of a build. It has no effect at runtime.' },
  { group: COMMAND, name: 'func', title: 'The function to run', text: 'Leave it out on a command that only holds subcommands.', snippet: 'wireCli' },
  { group: COMMAND, name: 'parameters', title: 'Positional arguments', text: 'Written the way help prints them: <itemId> is required, [region] is optional, [files...] takes the rest. Every name must be a key of the function’s input, or it fails to compile.', snippet: 'wb-cli-parameters' },
  { group: COMMAND, name: 'subcommands', title: 'Nest commands', text: 'shop catalogue list is catalogue with a list subcommand. Options declared higher up apply below.', snippet: 'wb-cli-nested' },
  { group: COMMAND, name: 'render', title: 'Print it your way', text: 'A renderer typed from the function’s output. It is the only thing that writes to the screen.', snippet: 'cliRenderer' },
  { group: COMMAND, name: 'description', title: 'The line in the help', text: 'Shown beside the command name. title sets the heading above the command’s own help.' },
  { group: COMMAND, name: 'isDefault', title: 'Run when nothing is named', text: 'Runs when the parent command is called with no subcommand, and is marked as the default in the help.' },
  { group: COMMAND, name: 'hidden', title: 'Leave it out of the help', text: 'It still runs. For commands a script calls rather than a person.' },
  { group: COMMAND, name: 'middleware', title: 'Wrap one command', text: 'Runs after the program’s middleware and any parent command’s.', more: MIDDLEWARE },
  { group: COMMAND, name: 'auth and permissions', title: 'Who may run it', text: 'Override the function’s own auth and permissions for this command. auth: true makes even a sessionless function ask for a session; auth: false cannot open a function that needs one.', more: PERMISSIONS },
  { group: OPTION, name: 'short', title: 'A one-letter alias', text: 'So --verbose can also be -v. Short flags can be grouped, as in -abc.' },
  { group: OPTION, name: 'default', title: 'A value when it is left out', text: 'Used when the flag is absent, and shown in the help.' },
  { group: OPTION, name: 'choices', title: 'A fixed set of values', text: 'Anything else is an error, and the allowed values are listed in the help.' },
  { group: OPTION, name: 'type', title: 'Rarely needed', text: 'string, number, boolean or string[]. Normally read from the function’s input schema, so set it only for a flag no function input describes.' },
  { group: RUN, name: 'local', title: 'Run it in-process', text: 'The generated entry point builds your services and runs the function on your machine, then exits. It suits admin scripts and dev tools.', snippet: 'ea-execute-cli', more: LOCAL },
  { group: RUN, name: 'channel', title: 'Run it on the server', text: 'Set in cli.entrypoints in pikku.config. The client parses the command and prints the result, and the function runs on your server, over a WebSocket channel at /cli/ and the program name by default.', more: REMOTE },
]

/** Known limits, stated plainly. */
export const LIMITS: Limit[] = [
  { text: 'The remote CLI needs a running server that can hold WebSocket channels.', to: '/docs/wiring/cli/remote-cli' },
  { text: 'On the remote CLI, renderers run on your machine with no services, so they can only format what they are given.' },
  { text: 'A command’s channel carries messages, not bytes: sending binary data from a CLI command throws.' },
  { text: 'A local run has no session of its own. Commands that run functions needing a session fail unless your middleware signs someone in.', to: '/docs/core-features/user-sessions' },
  { text: 'A wiring in the same file as the function it wires gets no metadata, and the program is skipped with a warning.' },
]
