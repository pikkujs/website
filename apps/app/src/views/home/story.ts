import type { StoryItem } from '@/components/Story/ScrollStory'

/* The homepage follows one function from the online-shop template, cancelOrder, outwards.
   Facts checked against the template (.template-online-shop) and @pikku/core on origin/main. */

const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const SCOPES = { to: '/docs/core-features/permission-guards', label: 'Read more about scopes and roles' }

/** What cancelOrder declares, top to bottom. */
export const ANATOMY: StoryItem[] = [
  { group: 'what it is', name: 'description', title: 'It says what it does', text: '“Cancel a pending order and restore stock.” People read it, and so does an AI agent choosing which tool to use.', snippet: 'cancelOrder' },
  { group: 'what it is', name: 'input', title: 'It says what it needs', text: 'An orderId. The schema is also the TypeScript type, and the input is checked against it before the function runs.', snippet: 'cancelOrder' },
  { group: 'who may call it', name: 'scopes', title: 'Who may cancel orders at all', text: 'orders:cancel. The caller’s session has to hold it. In the shop, the support role is given it when roles are declared.', snippet: 'defineRoles', more: SCOPES },
  { group: 'who may call it', name: 'permissions', title: 'Whether this order is theirs', text: 'owner: isOrderOwner. A check that looks the order up and compares its owner with the person calling. A scope can’t answer that, because it depends on the row.', snippet: 'shopIsOrderOwner', more: PERMISSIONS },
  { group: 'where it shows up', name: 'expose', title: 'Your apps can call it by name', text: 'expose: true puts it in the typed client that your apps import. Functions without it stay internal.', snippet: 'cancelOrder' },
  { group: 'where it shows up', name: 'node', title: 'It can be a step in a drawn flow', text: '“Cancel Order”, filed under Orders. That is how it appears when someone builds a workflow from nodes. Without it, it still works everywhere else.', snippet: 'cancelOrder' },
  { group: 'what it does', name: 'func', title: 'Then the part only you can write', text: 'It puts the stock back, marks the order cancelled and adds an audit event to a queue. Nothing in it checks who is calling. That was declared above, so it can’t be forgotten here.', snippet: 'cancelOrder', main: true },
]

/** One call to cancelOrder, in the order the runner handles it. */
export const ONE_CALL: StoryItem[] = [
  { name: 'A call arrives', gist: 'From anywhere', title: 'A call arrives', text: 'From the web app, the HTTP route or an agent. From here on it makes no difference which: every one goes through the same function runner.' },
  { name: 'Sign-in', gist: 'No session, no entry', title: 'Who is calling?', text: 'The session is resolved first. cancelOrder is a pikkuFunc, so a call without a signed-in user stops here with a 401.', snippet: 'sessionFunction', more: SESSIONS },
  { name: 'Scope', gist: 'orders:cancel, or 403', title: 'May they cancel orders?', text: 'The session must hold orders:cancel. Without it, the caller gets a 403 and nothing else runs.', snippet: 'scopedFunction', more: SCOPES },
  { name: 'Validation', gist: 'A real orderId', title: 'Is the input right?', text: 'The input is checked against the schema. A missing or malformed orderId never reaches the next step.' },
  { name: 'Permission', gist: 'Is it their order?', title: 'Is it their order?', text: 'isOrderOwner runs with the validated orderId in hand, looks the order up and compares its owner with the session. If it doesn’t match, it’s a 403.', snippet: 'shopIsOrderOwner', more: PERMISSIONS },
  { name: 'cancelOrder', gist: 'Only now', title: 'Now the function runs', text: 'Everything above already happened, so the body only does the work: stock back, order cancelled.', snippet: 'cancelOrder', main: true },
  { name: 'Audit event', gist: 'Handed to a queue', title: 'And hands the rest to a queue', text: 'It adds an audit-event job to a queue and returns. A queue worker picks the job up afterwards, through the same runner.', snippet: 'wireQueue' },
]
