import type { DeckItem } from '@/components/Story/Deck'
import type { FlowStage } from '@/components/Story/Figure'

/* Checked against the published @pikku/core 0.12.166 (scopes.js, function/function-runner.js, services/scope-service.d.ts,
   wirings/scope), @pikku/better-auth 0.12.67 (auth-session-scopes), @pikku/kysely 0.13.48 (schema/scope.schema:
   user_id references Better Auth's user table) and @pikku/cli 0.12.221 (serialize-local-services: dev and serve build
   and sync the scope service; scopes/roles audit and prune). */

const SCOPES = { to: '/docs/core-features/permission-guards', label: 'Read more about scopes and permissions' }
const SERVICE = { to: '/docs/api/scope-service', label: 'The ScopeService interface' }

export const FLOW: FlowStage[] = [
  { title: 'defineScope', lines: ['orders:cancel'], mono: true },
  { title: 'defineSystemRole', lines: ['support'], mono: true, via: 'in a' },
  { title: 'session.scopes', lines: ['what this user was granted'], via: 'gives' },
  { title: 'cancelOrder', main: true, via: 'opens' },
]

/** orders:cancel, from the declaration to the function that demands it. */
export const STORY: DeckItem[] = [
  { name: 'Declare', title: 'Say what can be done', text: 'The shop declares a tree of scopes in code. Every node can be granted, and a function asking for a scope nobody declared does not compile.', snippet: 'defineScopes', focus: ['defineScope({', ['orders: {', 'refund:']] },
  { name: 'Group', title: 'Bundle them into roles', text: 'A system role is a named set of scopes that ships with your code. support may cancel and refund orders. It can be granted, but not edited or deleted at run time.', snippet: 'defineRoles', focus: [['support: {', 'payments:manage']] },
  { name: 'Store', title: 'Write them down at startup', text: 'The scope service keeps scopes, roles and who holds them in your database, next to Better Auth’s users. pikku dev and pikku serve create it and sync your declarations; a server you start yourself does this.', snippet: 'pa-scope-service', focus: ['syncScopes(SCOPES)', 'syncSystemRoles(SYSTEM_ROLES)'], more: SERVICE },
  { name: 'Grant', title: 'Give a user a role', text: 'Granting is a call on the scope service, so you decide which of your functions may make it.', snippet: 'sec-grant-role', focus: ['scopes:', 'addUserToRole('] },
  { name: 'Resolve', title: 'The session picks them up', text: 'With Better Auth, its session middleware asks the scope service on each request. If you build sessions yourself, you ask and put the answer on the session.', snippet: 'pa-scope-service', focus: ['resolveScopes(userId)', "setSession?.({ userId, role: 'customer', scopes })"], more: { to: '/core/better-auth', label: 'Set up Better Auth' } },
  { name: 'Demand', title: 'The function asks for one', text: 'cancelOrder lists orders:cancel. A session without it, or without a parent that covers it, gets a 403 before permissions or your code run.', snippet: 'cancelOrder', focus: ['scopes:'], main: true, more: SCOPES },
]

const ASK = 'requiring'
const GRANT = 'granting'
const FRESH = 'how fresh'
const CLEAN = 'cleaning up'

const SETTINGS: DeckItem[] = [
  { group: ASK, name: 'scopes', title: 'On a function', text: 'All listed scopes are required. A sessionless function cannot have them. A wired addon can demand them for everything it brings.', snippet: 'scopedFunction', focus: ['scopes:'], more: { to: '/core/addons#security', label: 'Gating an addon' } },
  { group: ASK, name: 'parents and *', title: 'A parent covers its children', text: 'The admin role names catalogue and orders, which covers everything beneath each. orders:* does the same, and * alone covers every scope.', snippet: 'defineRoles', focus: [['admin: {', 'scopes:']] },
  { group: ASK, name: 'hasScopes', title: 'Check one yourself', text: 'The same rules as a function’s scopes, answering true or false instead of refusing.', snippet: 'pa-has-scopes', focus: ['hasScopes('] },
  { group: GRANT, name: 'addScopeToUser', title: 'One scope, no role', text: 'For the single exception. It adds to whatever the user’s roles already give.', snippet: 'sec-grant-scope', focus: ['addScopeToUser('], more: SERVICE },
  { group: GRANT, name: 'createRole', title: 'Roles made while it runs', text: 'For an admin screen. These can be changed and deleted, and may not take a system role’s name.', snippet: 'sec-create-role', focus: [['createRole({', '});']], more: SERVICE },
  { group: FRESH, name: 'scopesTtlSeconds', title: 'Cache for a while', text: 'By default Better Auth’s middleware reads grants on every request. Set a lifetime to trust a signed copy for that long, so a change takes up to that long to arrive.', snippet: 'sec-scopes-ttl', focus: ['scopesTtlSeconds:'] },
  { group: FRESH, name: 'live', title: 'Never cache this one', text: 'A function requiring a live scope, or one beneath it, has its grants read from the store on that call.', snippet: 'sec-live-scope', focus: ['live: true'] },
  { group: CLEAN, name: 'audit', title: 'See what is left behind', text: 'Removing a scope or role from code revokes nothing on deploy. It is marked undeclared, and audit shows who would be affected.', snippet: 'cmd-grants-audit' },
  { group: CLEAN, name: 'prune', title: 'Then remove it', text: 'prune deletes what is no longer declared. Leave off the yes flag and it only reports.', snippet: 'cmd-grants-prune' },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Requiring them', ASK],
  ['Granting them', GRANT],
  ['How fresh they are', FRESH],
  ['Cleaning up', CLEAN],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))
