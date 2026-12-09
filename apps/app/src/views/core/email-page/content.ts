import type { DeckItem } from '@/components/Story/Deck'

/* Written against pikku main (36bca613b and later), ahead of the release: @pikku/react-email and
   TemplateEmailService are not on npm yet. The templates were built and rendered, and the sends
   type-checked, against those builds. Do not publish this page before they are released. */

const EMAIL_DOCS = { to: '/docs/api/email-service', label: 'Read the email service docs' }
const I18N = { to: '/clients/translations', label: 'Read more about translations' }

/** What happens to one email, from the component you write to the message that leaves. */
export const STORY: DeckItem[] = [
  { name: 'Write it', title: 'An email is a React component', text: 'Each email is a component in packages/emails, with a function for its subject line. Its props are the data your code sends.', snippet: 'em-react-template', focus: ['export const subject', 'export const ResetPassword', 'url={resetUrl}'] },
  { name: 'Style it', title: 'Styled with Tailwind classes', text: 'Write ordinary className. The build turns each class into an inline style, because email clients ignore most stylesheets. A class that can’t be inlined, such as hover: or md:, fails the build with its file and line.', snippet: 'em-action', focus: ['<Heading className=', 'className="rounded-lg bg-primary'], main: true },
  { name: 'Your theme', title: 'The emails share your theme', text: 'Classes like bg-primary take their values from packages/theme/theme.css, the project’s theme file. Change it there and the emails follow.', snippet: 'cfg-email-theme', focus: ['--primary: oklch(0.210', '--color-primary:'] },
  { name: 'Words', title: 'The words live apart', text: 'The copy sits in messages/en.json, one file per language, and the component reads it as typed Paraglide messages.', snippet: 'cfg-email-locale', focus: ['reset_password_subject', 'reset_password_heading'], more: I18N },
  { name: 'Shared shell', title: 'One layout for every email', text: 'The header, width and footer are a component too. Each email goes inside it.', snippet: 'em-layout', focus: ['<Container', '{children}'] },
  { name: 'Samples', title: 'Each email has sample data', text: 'Made-up values for every template. The build renders each one in each language with them, so a broken email fails there and not in someone’s inbox.', snippet: 'em-samples', focus: ["'reset-password':"] },
  { name: 'Build', title: 'pikku all builds them', text: 'It runs the emails package’s build, renders every sample and writes a list of your emails. What ships is plain JavaScript that needs only React: Tailwind doesn’t run when an email is sent.', snippet: 'cmd-emails-build' },
  { name: 'Wire it', title: 'Hand them to the email service', text: 'TemplateEmailService takes the built package, renders the template you name and passes the result to whatever sends it.', snippet: 'em-wire', focus: ['new TemplateEmailService({', 'delegate: existingServices?.emailService'] },
  { name: 'Send', title: 'A function sends it', text: 'Name the template and give it its data. Declare emailService as a TypedEmailService of your templates, and a name that doesn’t exist, or the wrong data, doesn’t compile.', snippet: 'em-send-template', focus: ['emailService.send({', "name: 'reset-password'", 'data: { email, resetUrl }'], more: EMAIL_DOCS },
  { name: 'In development', title: 'Nothing is sent, and edits show', text: 'pikku dev logs each email without sending it. It rebuilds the templates as you save, so the next send shows your change without a restart.', snippet: 'cmd-emails-dev' },
  { name: 'Your provider', title: 'In production, write your sender', text: 'Pikku ships the interface, not a provider. Write a class with a send method that calls the service you use. It receives the finished subject, HTML and text.', snippet: 'em-provider', focus: ['implements EmailService', 'async send(', 'await fetch('], more: EMAIL_DOCS },
  { name: 'Swap it in', title: 'Then hand it to your app', text: 'Give it to the template service as its delegate. Your emails and functions don’t change.', snippet: 'em-provider-swap', focus: ['delegate: new ProviderEmailService(', 'emails,'] },
  { name: 'From a queue', title: 'Slow sends go through a queue', text: 'Add a job where the work happens and send from the queue worker, so a slow provider never holds up the request.', snippet: 'em-queue', focus: ['queueService?.add(', 'emailService.send({', 'wireQueueWorker('], more: { to: '/wires/queue', label: 'Read more about queues' } },
]

const SETUP = 'setup'
const INPUT = 'input'

/** The package and the send input. */
const PROPERTIES: DeckItem[] = [
  { group: SETUP, name: 'bun add', title: 'The build tools', text: 'All of them are dev dependencies; the package itself needs only react and react-dom to run.', snippet: 'cmd-emails-install' },
  { group: SETUP, name: 'package.json', title: 'The emails package', text: 'packages/emails exports its built JavaScript, with build, watch and type-check scripts.', snippet: 'cfg-email-scripts', focus: ['"build"', '"watch"'] },
  { group: SETUP, name: 'vite.config.mjs', title: 'The build', text: 'One line: where your theme file is.', snippet: 'cfg-email-vite', focus: ['emailsViteConfig({'] },
  { group: SETUP, name: 'pikku ui theme apply', title: 'The theme', text: 'Writes theme.css from your colours and fonts, and reports their contrast.', snippet: 'cmd-theme-apply' },
  { group: SETUP, name: 'types.ts', title: 'Names and data', text: 'Every template, the data it needs and the languages you have. Your backend imports these.', snippet: 'em-types', focus: ['export type EmailTemplates', 'export type EmailLocale'] },
  { group: INPUT, name: 'to · cc · bcc · replyTo', title: 'Who it goes to', text: 'Each takes one address or a list.', snippet: 'em-envelope', focus: ['to:', 'cc:', 'bcc:', 'replyTo:'] },
  { group: INPUT, name: 'from · subject · headers', title: 'How it is labelled', text: 'A template supplies its own subject.', snippet: 'em-labels', focus: ['from:', 'subject:', 'headers:'] },
  { group: INPUT, name: 'text · html · template', title: 'What it says', text: 'A text body, an HTML body with an optional text alternative, or a template. A template can’t be combined with either.', snippet: 'em-labels', focus: ['html:', 'text:'], more: EMAIL_DOCS },
  { group: INPUT, name: 'attachments', title: 'Files to attach', text: 'Each has a filename and its content as bytes or base64, with an optional type, and can be inline. Your provider class decides how they are sent.', snippet: 'em-attachment', focus: ['attachments: [', 'content:', 'disposition:'] },
]

export const PROPERTY_GROUPS: DeckItem[] = [
  ['The package', SETUP],
  ['What send takes', INPUT],
].map(([title, group]) => ({ name: title, title, text: '', parts: PROPERTIES.filter((p) => p.group === group) }))
