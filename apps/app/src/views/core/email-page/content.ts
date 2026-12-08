import type { DeckItem } from '@/components/Story/Deck'
import type { FlowStage } from '@/components/Story/Figure'

/* Checked against the published @pikku/core 0.12.166 and @pikku/cli 0.12.221: services/{email-service,
   local-email-service,email-template}, the generated pikku-emails.gen.ts, the pikku emails commands and
   pikku meta emails run on the shop, and a SecretValue in send() failing to type-check. */

const EMAIL_DOCS = { to: '/docs/api/email-service', label: 'Read the email service docs' }
const I18N = { to: '/docs/frontend/i18n', label: 'Read more about translations' }

/** The figure: from template files to an email that leaves (or, in development, gets logged). */
export const FLOW: FlowStage[] = [
  { title: 'Template files', mono: true, lines: ['emails/templates/', 'reset-password.html', 'locales/en.json'] },
  { title: 'pikku emails generate', lines: ['a typed renderer'], via: 'compile' },
  { title: 'emailService.send', mono: true, lines: ['reset-password'], main: true, via: 'call' },
  { title: 'Delivery', chips: ['dev: logged', 'prod: your provider'], via: 'then' },
]

/** What happens to one email, from the file you write to the message that leaves. */
export const STORY: DeckItem[] = [
  { name: 'Write a template', title: 'A template is an HTML file', text: 'Each email is an HTML body, a one-line subject and an optional plain-text version. Gaps are written {{name}}, and what your code puts into them is escaped in the HTML; three braces write it raw.', snippet: 'tpl-email-html', focus: ['{{t.resetPassword.heading}}', 'href="{{resetUrl}}"', '{{> footer}}'] },
  { name: 'Words and look', title: 'The words live apart', text: 'The copy sits in locales/en.json, one file per language, and the template reads it as {{t.resetPassword.heading}}. Colours and fonts come from theme.json. Change a word or a colour once, and every email follows.', snippet: 'cfg-email-locale', focus: ['"subject"', '"heading"'], more: I18N },
  { name: 'Partials', title: 'Shared pieces are written once', text: 'A layout and a footer sit in partials/, and a template pulls one in with {{> footer}}. Both shop emails end with this footer.', snippet: 'tpl-email-footer' },
  { name: 'Generate', title: 'The templates become code', text: 'pikku emails generate compiles the folder into one generated file: the template names, the locales, and a renderer that knows which variables each template reads. pikku dev regenerates it when you save.', snippet: 'cmd-emails-generate' },
  { name: 'Send', title: 'A function sends it', text: 'send takes the recipients and a template name, with its data and locale. The locale picks the copy, so pass one you have a file for; the shop has en. A secret value anywhere in the input fails to type-check, so it can’t be mailed by accident.', snippet: 'em-send-template', focus: ['emailService.send({', "name: 'reset-password'", 'locale,', 'data: { email, resetUrl }'], main: true, more: EMAIL_DOCS },
  { name: 'Render', title: 'The shop renders before it sends', text: 'The built-in services do not render a template by name. The shop wraps its sender in a small service that renders with the generated renderer first, then hands over the finished subject, HTML and text.', snippet: 'shopRenderedEmail', focus: ['renderEmailTemplate({', 'return this.delegate.send({', 'subject: rendered.subject'] },
  { name: 'In development', title: 'While you build, nothing is sent', text: 'LocalEmailService sends nothing. It logs the addresses and the subject, with bodies and attachments cut down to their lengths. Hand it a template that hasn’t been rendered and it logs the template’s data as it is.', snippet: 'shopServices', focus: ['new GeneratedTemplateEmailService', 'delegate: new LocalEmailService()'] },
  { name: 'Your provider', title: 'In production, write your sender', text: 'Pikku ships the interface, not a provider. Write a class with a send method that calls the service you use.', snippet: 'em-provider', focus: ['implements EmailService', 'async send(', 'await fetch('], more: EMAIL_DOCS },
  { name: 'Swap it in', title: 'Then hand it to your app', text: 'Build it in your services factory where the local one was. The shop’s rendering wrapper stays in front of it, and your functions don’t change.', snippet: 'em-provider-swap', focus: ['delegate: new ProviderEmailService(', 'emailService }'] },
  { name: 'From a queue', title: 'Slow sends go through a queue', text: 'Add a job where the work happens and send from the queue worker, so a slow provider never holds up the request.', snippet: 'em-queue', focus: ['queueService?.add(', 'emailService.send({', 'wireQueueWorker('], more: { to: '/wires/queue', label: 'Read more about queues' } },
]

const CLI = 'cli'
const FILES = 'files'
const INPUT = 'input'

/** Commands, the folder and the send input. */
const PROPERTIES: DeckItem[] = [
  { group: CLI, name: 'pikku emails init', title: 'Start the folder', text: 'Scaffolds the folder with starter locales, a theme, partials and a hello-world email. It won’t overwrite one that exists without --force.', snippet: 'cmd-emails-init' },
  { group: CLI, name: 'pikku emails catalog', title: 'See the ready-made emails', text: 'Lists the ready-made emails: invitation, magic link, password reset, receipt and welcome. Name one to see its locale block and how to wire it.', snippet: 'cmd-emails-catalog' },
  { group: CLI, name: 'pikku emails add', title: 'Copy one in', text: 'Copies a ready-made email into your folder and merges its copy into locales/en.json.', snippet: 'cmd-emails-add' },
  { group: CLI, name: 'pikku emails generate', title: 'Compile the templates', text: 'Writes the renderer and the list of templates and locales.', snippet: 'cmd-emails-generate' },
  { group: CLI, name: 'pikku meta emails', title: 'List what exists', text: 'Prints every template with the variables it reads, and your locales.', snippet: 'cmd-emails-list' },
  { group: FILES, name: 'emailTemplatesDir', title: 'Where the templates live', text: 'The folder, set in pikku.config.json.', snippet: 'cfg-email-dir' },
  { group: FILES, name: '<name>.subject.txt', title: 'The subject line', text: 'Beside <name>.html, and an optional <name>.text.txt.', snippet: 'tpl-email-subject' },
  { group: FILES, name: 'theme.json', title: 'The look', text: 'Colours and fonts the templates read as {{theme.…}}.', snippet: 'cfg-email-theme', focus: ['"accent"', '"button"'], more: I18N },
  { group: INPUT, name: 'to · cc · bcc · replyTo', title: 'Who it goes to', text: 'Each takes one address or a list.', snippet: 'em-envelope', focus: ['to:', 'cc:', 'bcc:', 'replyTo:'] },
  { group: INPUT, name: 'from · subject · headers', title: 'How it is labelled', text: 'A template supplies its own subject.', snippet: 'em-labels', focus: ['from:', 'subject:', 'headers:'] },
  { group: INPUT, name: 'text · html · template', title: 'What it says', text: 'A text body, an HTML body with an optional text alternative, or a template. A template can’t be combined with either.', snippet: 'em-labels', focus: ['html:', 'text:'], more: EMAIL_DOCS },
  { group: INPUT, name: 'attachments', title: 'Files to attach', text: 'Each has a filename and its content as bytes or base64, with an optional type, and can be inline. Your provider class decides how they are sent.', snippet: 'em-attachment', focus: ['attachments: [', 'content:', 'disposition:'] },
]

export const PROPERTY_GROUPS: DeckItem[] = [
  ['The commands', CLI],
  ['The folder', FILES],
  ['What send takes', INPUT],
].map(([title, group]) => ({ name: title, title, text: '', parts: PROPERTIES.filter((p) => p.group === group) }))
