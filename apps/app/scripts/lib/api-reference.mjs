/**
 * The /cli reference page (src/data/cli-reference.json) and the config half of
 * the /api explorer.
 *
 * Both are read from what Pikku itself ships, never written by hand here:
 *
 *   CLI     The command table @pikku/cli registers, which the published package
 *           carries as dist/.pikku/cli/pikku-cli-wirings-meta.gen.json. Addon
 *           commands bundled into the CLI (cloud, changes, report) are in it
 *           too, tagged with the package that provides them. A flag's type is
 *           resolved the way the CLI's own parser resolves it: the declared
 *           type, else the type in the command's input schema, else the type
 *           of its default, else string.
 *
 *   Config  The `PikkuCLIInput` type in the CLI source (packages/cli/types/
 *           config.d.ts), walked with the TypeScript compiler API so every
 *           nested key, its type and its doc comment arrive. The published
 *           package does not carry that file, and cli.schema.json (when it is
 *           published at all) describes the CLI's resolved config, derived
 *           paths included, not the file a person writes. So this needs a
 *           checkout of the pikku monorepo at the SAME version as the CLI.
 *           Each key is then checked against the loader's own allow-list
 *           (src/utils/config-keys.ts), because the loader, not the type, is
 *           what refuses a key at startup.
 *
 * Where upstream has no description, the entry says nothing: name, type, and
 * default only. Whether a key is required is also left unsaid: the type marks
 * rootDir, tsconfig and packageMappings as required, and the loader defaults
 * every one of them.
 */

import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'

/* ───────────────────────────── CLI ───────────────────────────── */

/**
 * How the top-level commands are grouped in the navigator. This is layout, not
 * content: a command missing from it lands in "More" and the sync says so.
 */
const CLI_GROUPS = [
  ['Generate', ['all', 'bootstrap', 'dist', 'schemas', 'fetch', 'websocket', 'rpc', 'react-query', 'product', 'tanstack-start', 'realtime', 'queue-service', 'openapi', 'nextjs', 'emails']],
  ['Develop', ['dev', 'serve', 'watch', 'check', 'validate', 'ci', 'binary']],
  ['Scaffold', ['new', 'enable', 'app', 'addons', 'import', 'examples', 'skills', 'ui']],
  ['Data and access', ['db', 'scopes', 'roles', 'versions', 'i18n', 'mocks', 'webhooks']],
  ['Test', ['scenario', 'virtual-user']],
  ['Inspect', ['doc', 'info', 'meta', 'graph', 'knowledge']],
  ['Release and deploy', ['release', 'audit', 'update', 'deploy']],
  ['Account and cloud', ['login', 'logout', 'whoami', 'cloud', 'changes', 'report']],
]
const GLOBAL_GROUP = 'Every command'

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

/** The input schema a command's function validates against, if the package ships it. */
const makeTypeResolver = (cliDir) => {
  const roots = new Map()
  const rootFor = (packageName) => {
    if (!roots.has(packageName ?? '')) {
      const base = packageName
        ? join(cliDir, 'dist/node_modules', packageName, 'dist/.pikku/addon')
        : join(cliDir, 'dist/.pikku')
      const metaPath = join(base, 'function/pikku-functions-meta.gen.json')
      roots.set(packageName ?? '', {
        base,
        meta: existsSync(metaPath) ? readJson(metaPath) : {},
      })
    }
    return roots.get(packageName ?? '')
  }
  return (command, option) => {
    if (option.type) return option.type
    const root = rootFor(command.packageName)
    const schemaName = root.meta[command.pikkuFuncId]?.inputSchemaName
    const schemaPath = schemaName && join(root.base, 'schemas/schemas', `${schemaName}.schema.json`)
    if (schemaPath && existsSync(schemaPath)) {
      const property = readJson(schemaPath).properties?.[option.__name]
      const declared = Array.isArray(property?.type)
        ? property.type.filter((entry) => entry !== 'null')[0]
        : property?.type
      if (declared === 'array') return 'string[]'
      if (declared === 'number' || declared === 'integer') return 'number'
      if (declared === 'boolean') return 'boolean'
      if (declared === 'string') return 'string'
    }
    if (typeof option.default === 'boolean') return 'boolean'
    if (typeof option.default === 'number') return 'number'
    return 'string'
  }
}

const flagLine = (name, option, type) => {
  const parts = [option.short ? `-${option.short}, ` : '', `--${kebab(name)}`]
  if (type !== 'boolean') parts.push(` <${option.choices ? option.choices.join('|') : type}>`)
  return parts.join('')
}

const showDefault = (value) => (typeof value === 'string' ? JSON.stringify(value) : String(value))

const usageOf = (path, command) => {
  const positionals = (command.positionals ?? [])
    .map((p) => {
      const name = `${p.name}${p.variadic ? '...' : ''}`
      return p.required ? `<${name}>` : `[${name}]`
    })
    .join(' ')
  const hasFlags = Object.keys(command.options ?? {}).length > 0
  return ['pikku', ...path, positionals, hasFlags ? '[flags]' : ''].filter(Boolean).join(' ')
}

const firstSentence = (text) => {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  const match = /^(.+?[.!?])(?:\s+(?=[A-Z`(])|$)/.exec(clean)
  const sentence = match ? match[1] : clean
  return sentence.length > 220 ? `${sentence.slice(0, 217).trimEnd()}…` : sentence
}

/** A one-line summary for a list row, and the whole text when there is more of it. */
const described = (description) => {
  if (!description) return {}
  const summary = firstSentence(description)
  const whole = String(description).replace(/\s+/g, ' ').trim()
  return { summary, ...(whole !== summary ? { docs: whole } : {}) }
}

export const buildCliEntry = ({ cliDir, version }) => {
  const metaPath = join(cliDir, 'dist/.pikku/cli/pikku-cli-wirings-meta.gen.json')
  if (!existsSync(metaPath)) {
    throw new Error(`[api-reference] ${metaPath} not found. Is ${cliDir} a published @pikku/cli?`)
  }
  const program = readJson(metaPath).programs.pikku
  const typeOf = makeTypeResolver(cliDir)
  const stats = { commands: 0, flags: 0, undescribedCommands: 0, undescribedFlags: 0, globalFlags: 0 }

  /* A flag as the /cli page lists it: its parts apart, so the page can set the
     name, the type and the default in their own columns. */
  const flagOf = (name, option, type) => ({
    name: `--${kebab(name)}`,
    ...(option.short ? { short: `-${option.short}` } : {}),
    type,
    ...(option.choices ? { choices: option.choices.map(String) } : {}),
    ...(option.default !== undefined ? { default: showDefault(option.default) } : {}),
    ...(option.description ? { doc: String(option.description).replace(/\s+/g, ' ').trim() } : {}),
  })

  const flagsOf = (path, command) =>
    Object.entries(command.options ?? {}).map(([name, option]) => {
      const type = typeOf(command, { ...option, __name: name })
      stats.flags += 1
      if (!option.description) stats.undescribedFlags += 1
      return {
        line: flagLine(name, option, type),
        ...(option.description ? { doc: option.description } : {}),
        ...(option.default !== undefined ? { default: showDefault(option.default) } : {}),
        flag: flagOf(name, option, type),
      }
    })

  const symbolFor = (path, command) => {
    stats.commands += 1
    if (!command.description) stats.undescribedCommands += 1
    return {
      name: path.join(' '),
      kind: 'command',
      ...described(command.description),
      line: usageOf(path, command),
      usage: { label: 'run it', text: usageOf(path, command) },
      members: flagsOf(path, command),
      provider: command.packageName || undefined,
      args: (command.positionals ?? []).map((p) => ({
        name: p.name,
        ...(p.required ? { required: true } : {}),
        ...(p.variadic ? { variadic: true } : {}),
      })),
    }
  }

  const collect = (path, command, into) => {
    const subs = Object.entries(command.subcommands ?? {}).filter(([, sub]) => !sub.hidden)
    const hasOwnSurface =
      subs.length === 0 || Object.keys(command.options ?? {}).length > 0 || (command.positionals ?? []).length > 0
    if (hasOwnSurface) into.push(symbolFor(path, command))
    for (const [name, sub] of subs) collect([...path, name], sub, into)
  }

  const unplaced = []
  const groupOf = (name) => {
    const found = CLI_GROUPS.find(([, names]) => names.includes(name))
    if (!found) unplaced.push(name)
    return found ? found[0] : 'More'
  }

  const leaves = Object.entries(program.commands)
    .filter(([, command]) => !command.hidden)
    .map(([name, command]) => {
      const symbols = []
      collect([name], command, symbols)
      return {
        specifier: `pikku ${name}`,
        name,
        step: groupOf(name),
        summary: command.description ?? '',
        symbols,
      }
    })

  const globals = Object.entries(program.options ?? {})
  stats.globalFlags = globals.length
  leaves.push({
    specifier: 'global flags',
    name: 'global-flags',
    step: GLOBAL_GROUP,
    summary: 'Flags every command accepts, whichever command it is.',
    symbols: globals.map(([name, option]) => {
      const type = typeOf({}, { ...option, __name: name })
      if (!option.description) stats.undescribedFlags += 1
      stats.flags += 1
      return {
        name: `--${kebab(name)}`,
        kind: 'flag',
        ...described(option.description),
        line: flagLine(name, option, type),
        usage: { label: 'pass it', text: flagLine(name, option, type) },
        ...(option.default !== undefined ? { defaultValue: showDefault(option.default) } : {}),
        flag: flagOf(name, option, type),
      }
    }),
  })

  const order = [...CLI_GROUPS.map(([name]) => name), 'More', GLOBAL_GROUP]
  const groups = order.filter((name) => leaves.some((leaf) => leaf.step === name)).map((name) => ({ name }))

  /* The /cli page's copy: groups in the navigator's order, each top-level
     command in the order CLI_GROUPS lists it, and the global flags apart. */
  const slugOf = (name) => `pikku-${name.replace(/\s+/g, '-')}`
  const placeIn = (group, name) => {
    const names = CLI_GROUPS.find(([each]) => each === group)?.[1] ?? []
    const at = names.indexOf(name)
    return at < 0 ? names.length : at
  }
  const commandOf = (symbol) => ({
    name: symbol.name,
    slug: slugOf(symbol.name),
    ...(symbol.summary ? { summary: symbol.summary } : {}),
    ...(symbol.docs ? { docs: symbol.docs } : {}),
    usage: symbol.usage.text,
    args: symbol.args,
    flags: symbol.members.map((member) => member.flag),
    ...(symbol.provider ? { provider: symbol.provider } : {}),
  })
  const reference = {
    version,
    /** What `pikku` with no command runs. */
    defaultCommand: Object.entries(program.commands).find(([, command]) => command.isDefault)?.[0] ?? null,
    groups: order
      .filter((name) => name !== GLOBAL_GROUP && leaves.some((leaf) => leaf.step === name))
      .map((name) => ({
        name,
        tops: leaves
          .filter((leaf) => leaf.step === name)
          .sort((a, b) => placeIn(name, a.name) - placeIn(name, b.name))
          .map((leaf) => ({
            name: leaf.name,
            slug: slugOf(leaf.name),
            ...(leaf.summary ? { summary: String(leaf.summary).replace(/\s+/g, ' ').trim() } : {}),
            commands: leaf.symbols.map(commandOf),
          })),
      })),
    globalFlags: leaves.find((leaf) => leaf.step === GLOBAL_GROUP).symbols.map((symbol) => symbol.flag),
    stats: { commands: stats.commands, flags: stats.flags },
  }

  return {
    reference,
    entry: {
      id: 'cli',
      job: 'Run the pikku command line',
      specifierBase: 'pikku',
      summary:
        'Every command and flag of the pikku CLI, read from the commands the installed `@pikku/cli` registers. Running `pikku` with no command runs `pikku all`. Flags are written kebab-case, as `--fail-on-error` or `--port=8080`, and a boolean flag is turned off with `--no-<flag>`.',
      groups,
      leaves,
    },
    stats,
    unplaced,
    version,
  }
}

/* ──────────────────────────── config ──────────────────────────── */

/** The loader's allow-list, evaluated from its own source. */
const loadLoaderShape = async (ts, sourceDir) => {
  const file = join(sourceDir, 'src/utils/config-keys.ts')
  const js = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText
  const patched =
    js.replace(/import\s*\{\s*PikkuCLIConfigError\s*\}[^\n]*\n/, 'class PikkuCLIConfigError extends Error {}\n') +
    '\nexport { SHAPE }\n'
  const mod = await import(`data:text/javascript;base64,${Buffer.from(patched).toString('base64')}`)
  return mod.SHAPE
}

/** Is `segments` a key the loader lets through? */
const loaderAllows = (shape, segments) => {
  let at = shape
  for (const segment of segments) {
    if (at === 'any') return true
    if (at.each) {
      at = at.each
      continue
    }
    if (!(segment in at.keys)) return false
    at = at.keys[segment]
  }
  return true
}

export const buildConfigEntry = async ({ sourceDir, version }) => {
  const cliSource = join(sourceDir, 'packages/cli')
  const typesFile = join(cliSource, 'types/config.d.ts')
  if (!existsSync(typesFile)) throw new Error(`[api-reference] ${typesFile} not found.`)
  const sourceVersion = readJson(join(cliSource, 'package.json')).version
  if (sourceVersion !== version) {
    throw new Error(
      `[api-reference] the pikku checkout at ${sourceDir} is ${sourceVersion} but the CLI is ${version}. ` +
        'Check out the tag that matches, or point PIKKU_SOURCE_DIR at one that does.'
    )
  }
  const ts = createRequire(join(cliSource, 'package.json'))('typescript')
  const shape = await loadLoaderShape(ts, cliSource)

  const program = ts.createProgram([typesFile], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    noEmit: true,
    strict: true,
  })
  const checker = program.getTypeChecker()
  const sourceFile = program.getSourceFile(typesFile)
  let root
  ts.forEachChild(sourceFile, (node) => {
    if (ts.isTypeAliasDeclaration(node) && node.name.text === 'PikkuCLIInput') {
      root = checker.getTypeAtLocation(node.name)
    }
  })
  if (!root) throw new Error('[api-reference] PikkuCLIInput not found in config.d.ts')

  const membersOf = (type) => {
    const found = []
    const visit = (each) => (each.isUnion() ? each.types.forEach(visit) : found.push(each))
    visit(checker.getNonNullableType(type))
    return found
  }
  const isBoolean = (type) => (type.flags & ts.TypeFlags.BooleanLike) !== 0
  const display = (type, depth = 0) => {
    const parts = []
    for (const each of membersOf(type)) {
      let text
      if (isBoolean(each)) text = 'boolean'
      else if (checker.isArrayType(each)) text = `${display(checker.getTypeArguments(each)[0], depth + 1)}[]`.replace(/^(.*\|.*)\[\]$/, '($1)[]')
      else if (each.getStringIndexType() && each.getProperties().length === 0)
        text = `Record<string, ${display(each.getStringIndexType(), depth + 1)}>`
      else if (each.flags & ts.TypeFlags.Object || each.isIntersection()) text = 'object'
      else text = checker.typeToString(each)
      if (!parts.includes(text)) parts.push(text)
    }
    const booleanAt = parts.indexOf('boolean')
    if (booleanAt > 0) parts.unshift(...parts.splice(booleanAt, 1))
    return parts.join(' | ')
  }

  const rows = []
  const excluded = []
  const walk = (type, prefix, segments, seen) => {
    for (const member of membersOf(type)) {
      if (member.getCallSignatures().length) continue
      if (checker.isArrayType(member)) {
        const element = checker.getTypeArguments(member)[0]
        if (element) walk(element, `${prefix}[]`, segments, seen)
        continue
      }
      const index = member.getStringIndexType()
      if (index && member.getProperties().length === 0) {
        walk(index, `${prefix}.<name>`, [...segments, '<name>'], seen)
        continue
      }
      if (!(member.flags & ts.TypeFlags.Object) && !member.isIntersection()) continue
      for (const property of member.getProperties()) {
        const declaration = property.valueDeclaration
        const propertyType = checker.getTypeOfSymbolAtLocation(property, declaration)
        const path = prefix ? `${prefix}.${property.name}` : property.name
        const at = [...segments, property.name]
        if (!loaderAllows(shape, at)) {
          excluded.push(path)
          continue
        }
        const doc = ts.displayPartsToString(property.getDocumentationComment(checker)).trim()
        rows.push({
          path,
          depth: at.length - 1,
          top: at[0],
          type: display(propertyType),
          doc,
        })
        if (!seen.has(propertyType)) {
          seen.add(propertyType)
          walk(propertyType, path, at, seen)
          seen.delete(propertyType)
        }
      }
    }
  }
  walk(root, '', [], new Set())

  // A union of an object and a boolean arrives once per visit; keep the first.
  const unique = [...new Map(rows.map((row) => [row.path, row])).values()]
  const hasChildren = new Set(unique.filter((row) => row.depth > 0).map((row) => row.top))
  const topLevelOrder = [...new Set(unique.map((row) => row.top))]

  const symbolOf = (row) => ({
    name: row.path,
    kind: 'key',
    summary: row.doc ? firstSentence(row.doc) : undefined,
    docs: row.doc && row.doc.replace(/\s+/g, ' ').trim() !== firstSentence(row.doc) ? row.doc : undefined,
    line: row.type,
    usage: { label: 'type', text: row.type },
  })

  const leaves = []
  const scalars = unique.filter((row) => !hasChildren.has(row.top))
  if (scalars.length) {
    leaves.push({
      specifier: 'top-level keys',
      name: 'top-level',
      step: 'Top level',
      summary: 'Keys that sit directly in pikku.config.json and have nothing nested under them.',
      symbols: scalars.map(symbolOf),
    })
  }
  for (const top of topLevelOrder.filter((key) => hasChildren.has(key))) {
    const mine = unique.filter((row) => row.top === top)
    const head = mine.find((row) => row.path === top)
    leaves.push({
      specifier: top,
      name: top,
      step: 'Sections',
      summary: head?.doc ? firstSentence(head.doc) : '',
      symbols: mine.map(symbolOf),
    })
  }

  const stats = {
    keys: unique.length,
    undescribed: unique.filter((row) => !row.doc).length,
    excluded,
    undescribedPaths: unique.filter((row) => !row.doc).map((row) => row.path),
  }

  return {
    entry: {
      id: 'config',
      job: 'Configure a project in pikku.config.json',
      specifierBase: 'pikku.config.json',
      summary:
        'Every key `pikku.config.json` accepts, read from the CLI’s config type and checked against the loader’s own list of keys. The loader refuses a key it does not know when the config loads.',
      groups: [{ name: 'Top level' }, { name: 'Sections' }].filter((group) => leaves.some((leaf) => leaf.step === group.name)),
      leaves,
    },
    stats,
    version,
  }
}

export const resolvePikkuSource = (root) => {
  const candidates = [process.env.PIKKU_SOURCE_DIR, resolve(root, '../../../pikku-main')].filter(Boolean)
  return candidates.find((dir) => existsSync(join(dir, 'packages/cli/types/config.d.ts'))) ?? null
}
