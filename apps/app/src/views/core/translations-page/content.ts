import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/cli 0.12.221 (the i18n commands, validate/i18n-checks, config-keys), @pikku/react 0.12.23,
   the JSX gate in @pikku/react/i18n-jsx, @pikku/paraglide 0.12.10, and by running pikku i18n list, add, key,
   check, usage, unused, sync and default on a copy of the shop. */


/** "Add to basket", from one English catalogue to a German shop. */
export const STORY: DeckItem[] = [
  { name: 'Write it once', title: 'Every word a person reads has a key', text: 'The app’s messages live in messages/en.json. Paraglide JS compiles them into one typed function per key, and parameters such as count become typed arguments.', snippet: 'cfg-tr-messages' },
  { name: 'Use it', title: 'The button asks for its message by name', text: 'The catalogue card calls m.catalogue__add(). A key that does not exist is a type error.', snippet: 'tr-card', focus: ['m.catalogue__add()'], main: true },
  { name: 'A bare string', title: 'Text typed straight into the UI does not compile', text: 'The app’s JSX runtime is @pikku/react/i18n-jsx, which refuses a bare string as the text of an element, and the shop’s own components pass that on, so their text props take a message, not a string. The template keeps the bare string as a @ts-expect-error line, so if it ever compiled, its own type check would fail.', snippet: 'tr-gate', focus: ['@ts-expect-error', '<Button>Add to basket</Button>'] },
  { name: 'Data is not copy', title: 'A product’s name is said to be data', text: 'The name of the cups comes from the database and is not translated. asI18n marks it as outside data, and only takes a variable, never a literal.', snippet: 'tr-card', focus: ['asI18n(item.name)', 'asI18n(money('] },
  { name: 'Parameters', title: 'A number in the sentence', text: '“3 left” is one message with a count, so a language can put the number where its grammar wants it.', snippet: 'tr-param', focus: ['m.catalogue__low_stock({ count: stock })'] },
  { name: 'Add German', title: 'One command adds a language', text: 'pikku i18n add writes messages/de.json with every key, each marked %i18n-missing%, and adds de to the project’s locales.', snippet: 'cmd-tr-add' },
  { name: 'Translate', title: 'Set a key in several languages at once', text: 'Placeholders must match across languages. --update changes a key that is already there.', snippet: 'cmd-tr-key' },
  { name: 'Check', title: 'Find what is still in English', text: 'Fails on duplicate keys, placeholders that differ and keys a language lacks. With --strict it also fails while anything is still marked missing.', snippet: 'cmd-tr-check' },
  { name: 'Gate the build', title: 'An incomplete language does not ship', text: 'pikku validate fails when a language listed in the project is missing keys or translations.', snippet: 'cmd-validate' },
  { name: 'Open in German', title: 'Choose the language a visitor starts in', text: 'Writes src/i18n/active.json. The base language stays English, because it is what every other catalogue is made from.', snippet: 'cmd-tr-default' },
]

const CMDS = 'commands'
const CODE = 'code'
const FILES = 'files'

const SET: DeckItem[] = [
  { group: CMDS, name: 'i18n list', title: 'Every catalogue and language', text: 'With how many keys each has and how many are untranslated. The shop has two catalogues: the app and its emails.', snippet: 'cmd-tr-list' },
  { group: CMDS, name: 'i18n add', title: 'A new language', text: 'Two letters, with an optional region such as pt-BR. It refuses a file that already exists.', snippet: 'cmd-tr-add' },
  { group: CMDS, name: 'i18n key', title: 'Set one key', text: 'The base language’s text is required; other languages are marked missing until given.', snippet: 'cmd-tr-key' },
  { group: CMDS, name: 'i18n sync', title: 'Catch up after edits', text: 'Adds keys the base has and a language lacks, marked missing. Keys only a translation still has are reported, not deleted.', snippet: 'cmd-tr-sync' },
  { group: CMDS, name: 'i18n check', title: 'Is every language complete', text: 'Exit 1 on problems; --strict also on untranslated values.', snippet: 'cmd-tr-check' },
  { group: CMDS, name: 'i18n usage', title: 'Where each key is used', text: 'The files that call each key, or unused.', snippet: 'cmd-tr-usage' },
  { group: CMDS, name: 'i18n unused', title: 'Keys nothing calls', text: 'It refuses to guess while any code reads the messages by a computed name, and says where.', snippet: 'cmd-tr-unused' },
  { group: CMDS, name: 'i18n default', title: 'The language a visitor opens in', text: 'The language must already be listed.', snippet: 'cmd-tr-default' },
  { group: CODE, name: 'asI18n', title: 'Outside data', text: 'Names, ids and formatted numbers that come from elsewhere. A literal string is refused.', snippet: 'tr-gate', focus: ['asI18n(name)'] },
  { group: CODE, name: 'sep', title: 'Punctuation between two values', text: 'Only takes punctuation and symbols, so a word cannot hide in it.', snippet: 'tr-sep', focus: ['sep('] },
  { group: CODE, name: 'paraglideEnums', title: 'Labels for database enums', text: 'A Vite plugin from @pikku/paraglide that writes a label map from enum__ keys and checks it against the database’s enums.', snippet: 'paraglide-enums-vite-config', focus: ['paraglideEnums('] },
  { group: CODE, name: 'enum labels', title: 'Use the generated map', text: 'Each value of the order status enum has a message, so a status is shown in the visitor’s language.', snippet: 'enum-label-lookup', focus: ['orderStatus[status]()'] },
  { group: CODE, name: 'createLocaleStore', title: 'Remember the choice', text: 'From @pikku/react: keeps the language in localStorage under storageKey, gives right-to-left languages their direction, and makes the compiled messages follow it.', snippet: 'create-locale-store', focus: ['createLocaleStore(', 'storageKey', 'overwriteGetLocale'] },
  { group: CODE, name: 'localeDir', title: 'Direction follows the language', text: 'The store works out dir from the active locale and sets it, with lang, on the document root at startup, so a saved right-to-left choice does not flash the wrong way. ar, he, fa and ur are right-to-left unless rtlLanguages says otherwise. Write flow-relative styles, such as margin-inline-start, text-align: start and Tailwind’s ms and me, never margin-left or ml, and Arabic or Hebrew is just another catalogue.', snippet: 'create-locale-store', focus: ['localeDir'] },
  { group: CODE, name: 'debugLocale', title: 'Find text that skipped a message', text: 'A pseudo-locale that renders every message as block glyphs, so whatever you can still read never went through one. It is a catalogue, not a wrapper, so unused messages still tree-shake, and placeholders and spaces are left alone. paraglideMaskLocale, from @pikku/paraglide/vite and placed before paraglideVitePlugin, writes it in dev and deletes it on a production build. Name its code here, and keep that code out of your locales list, because the list drives URL prefixes, hreflang and backend locale parameters.', snippet: 'create-locale-store', focus: ['debugLocale'] },
  { group: CODE, name: '?i18n-debug', title: 'Turn the mask on', text: 'Add ?i18n-debug to the URL, with ?i18n-debug=0 to turn it off, or set localStorage["i18n-debug"] to 1, or I18N_DEBUG=1 when rendering on the server. The answer is read once and cached, so reload after changing the localStorage flag.' },
  { group: FILES, name: 'metaLocale', title: 'The language of what you write in code', text: 'In pikku.config.json, a BCP-47 tag such as en, de or pt-BR, English when left out. It says what language the descriptions, feature and scenario names, step templates and role descriptions you write in code are in, for the console that reads them back. It is canonicalised, a hyphen is required, so de_DE fails config loading, and the old spelling locale is rejected. It renames nothing, and it is not the language your app speaks to its users.' },
  { group: FILES, name: 'settings.json', title: 'The languages of a catalogue', text: 'project.inlang/settings.json names the base language and lists the others. A language file not listed there is a draft the checks leave alone.', snippet: 'cfg-tr-settings' },
  { group: FILES, name: 'active.json', title: 'Where a visitor starts', text: 'Written by i18n default.', snippet: 'cfg-tr-active' },
  { group: FILES, name: 'i18n.ignore', title: 'Folders the source checks skip', text: 'In pikku.config.json: paths whose literal text is not for people, such as developer tools.', snippet: 'cfg-tr-ignore' },
]

export const SETTING_GROUPS = inGroups(SET, [
  [CMDS, 'pikku i18n'],
  [CODE, 'In the code'],
  [FILES, 'Files and config'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'Pikku translates the interface, not your data. A product’s name in German is a column you add yourself.' },
  { text: 'The messages are compiled by Paraglide JS, from inlang. Pikku adds the commands, the type checks and the React helpers.' },
  { text: 'With more than one catalogue, as in the shop, add, key and default need --app.' },
  { text: 'A language code is two letters with an optional region. Codes such as fil or zh-Hans are refused.' },
  { text: 'i18n sync reports keys a language has and the base does not, but leaves them in the file.' },
]
