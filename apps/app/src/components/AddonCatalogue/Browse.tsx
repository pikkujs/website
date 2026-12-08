import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Globe, LayoutGrid } from 'lucide-react';
import Layout from '@/components/site/Layout';
import Link from '@/components/site/Link';
import useBaseUrl from '@/components/site/useBaseUrl';
import { PaperPage, Section, Wrap, H1, Lead } from '@/components/PaperLayout';
import { Band, Mark, Tiles, wall, type WallBand, type WallItem } from '@/components/Catalogue/Wall';
import Combobox, { type Option } from './Combobox';
import { categoryIcon } from './categoryIcons';
import type { AddonRow } from '@/lib/catalogue';
import {
  addonEntries, categoryKey, categoryLabel, search, specEntries,
  type Entry, type SpecRow,
} from '@/lib/catalogue-search';
import styles from './catalogue.module.css';

/* One search over both catalogues. The addons come with the page, so they are in the prerendered HTML; the
   2,500 connectors are fetched in the browser and drawn a page at a time. */

type Kind = 'all' | 'addons' | 'connectors';
type Filters = { q: string; kind: Kind; category: string; provider: string; auth: string; pricing: string };

const NONE: Filters = { q: '', kind: 'all', category: '', provider: '', auth: '', pricing: '' };
const PAGE_SIZE = 96;

const AUTH_LABELS: Record<string, string> = {
  oauth2: 'OAuth 2',
  openIdConnect: 'OpenID Connect',
  bearer: 'Bearer token',
  basic: 'Basic auth',
  'apiKey:header': 'API key (header)',
  'apiKey:query': 'API key (query)',
  'apiKey:cookie': 'API key (cookie)',
};
const PRICING_LABELS: Record<string, string> = {
  'free-tier': 'Has a free tier',
  free: 'Free',
  freemium: 'Freemium',
  usage_based: 'Usage-based',
  paid: 'Paid',
  enterprise: 'Enterprise',
};
const STATUS_LABELS: Record<string, string> = { beta: 'Beta', deprecated: 'Deprecated', sunset: 'Sunset' };

/** Matches `specSlug` in scripts/generate-registry.mjs, which names the files behind /openapis/<slug>. */
const specSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '');
const plural = (n: number, one: string) => `${n.toLocaleString('en-US')} ${n === 1 ? one : `${one}s`}`;
const shellArg = (s: string) => (/\s/.test(s) ? `"${s}"` : s);

const addonItem = ({ row, title }: Entry<AddonRow>): WallItem => ({
  id: row.slug,
  kind: 'addon',
  title,
  subtitle: row.name.replace('@pikku/addon-', ''),
  meta: plural(row.functionCount, 'function'),
  logo: row.logo,
  href: `/addons/${row.slug}`,
  also: row.specs?.map((spec, i) => ({
    label: row.specs!.length === 1 ? 'Also as OpenAPI spec' : i ? `spec ${i + 1}` : 'OpenAPI spec 1',
    title: `${spec.title} (${spec.name})`,
    href: `/openapis/${spec.slug}`,
  })),
});

const specItem = (ready: Map<string, string>) => ({ row, title }: Entry<SpecRow>): WallItem => ({
  id: row.name,
  kind: 'connector',
  title,
  subtitle: row.name,
  meta: [
    row.operations ? plural(row.operations, 'operation') : null,
    STATUS_LABELS[row.apiStatus ?? ''],
  ].filter(Boolean).join(' · '),
  // apis.guru serves a picture of the words "no logo"; the initials read better
  logo: row.logo?.includes('no-logo') ? undefined : row.logo,
  externalLogo: true,
  href: `/openapis/${specSlug(row.name)}`,
  also: row.addon && ready.has(row.addon)
    ? [{ label: 'Ready as an addon', title: `${ready.get(row.addon)} addon`, href: `/addons/${row.addon}` }]
    : undefined,
});

/** Options of one filter, counted over the entries the other filters leave. */
const tally = <T,>(entries: Entry<T>[], values: (e: Entry<T>) => string[], into: Map<string, number>) => {
  for (const e of entries) for (const v of values(e)) into.set(v, (into.get(v) ?? 0) + 1);
  return into;
};

/** A provider's own mark: the logo of its one ready addon, else the logo most of its specs carry. A provider with
 *  many addons (Google, AWS) is not any one of its products. */
function providerLogos(addons: AddonRow[], specs: SpecRow[]) {
  const tallies = new Map<string, Map<string, number>>();
  for (const { provider, logo } of specs) {
    if (!provider || !logo || logo.includes('no-logo')) continue;
    const seen = tallies.get(provider) ?? new Map<string, number>();
    tallies.set(provider, seen.set(logo, (seen.get(logo) ?? 0) + 1));
  }
  const logos = new Map<string, { logo: string; external: boolean }>();
  for (const [provider, seen] of tallies) logos.set(provider, { logo: [...seen].sort((a, b) => b[1] - a[1])[0][0], external: true });
  const own = new Map<string, string[]>();
  for (const { provider, logo } of addons) if (provider && logo) own.set(provider, [...(own.get(provider) ?? []), logo]);
  for (const [provider, [logo, more]] of own) if (!more) logos.set(provider, { logo, external: false });
  return logos;
}

const categoryMark = (key: string) => {
  const Icon = key ? categoryIcon(key) : LayoutGrid;
  return <Icon size={18} strokeWidth={1.75} />;
};

function SectionTitle({ id, title, count, text, command }: {
  id: string;
  title: string;
  count?: number;
  text: string;
  command: string;
}): React.ReactNode {
  return (
    <div className={styles.kindHead} id={id}>
      <h2 className={styles.kindName}>
        {title}
        {count !== undefined && <span className={styles.kindCount}>{count.toLocaleString('en-US')}</span>}
      </h2>
      <p className={styles.kindText}>{text}</p>
      <code className={styles.kindCommand}>{command}</code>
    </div>
  );
}

export default function Browse({ addons }: { addons: AddonRow[] }): React.ReactNode {
  const specsUrl = useBaseUrl('/__data/openapis-browse.json');
  const [filters, setFilters] = useState<Filters>(NONE);
  const [specs, setSpecs] = useState<SpecRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);
  /* The query string is read once on mount (the prerendered HTML has none) and written back after that. */
  const [fromUrl, setFromUrl] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const kind = p.get('kind');
    setFilters({
      q: p.get('q') ?? '',
      kind: kind === 'addons' || kind === 'connectors' ? kind : 'all',
      category: p.get('category') ? categoryKey(p.get('category')!) : '',
      provider: p.get('provider') ?? '',
      auth: kind === 'connectors' ? (p.get('auth') ?? '') : '',
      pricing: kind === 'connectors' ? (p.get('pricing') ?? '') : '',
    });
    setFromUrl(true);
  }, []);

  useEffect(() => {
    if (!fromUrl) return;
    const p = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) if (value && !(key === 'kind' && value === 'all')) p.set(key, value);
    const query = p.toString();
    // The native method, not the router's wrapper: typing must not reload the route or move the scroll.
    History.prototype.replaceState.call(window.history, window.history.state, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
  }, [filters, fromUrl]);

  useEffect(() => {
    let live = true;
    fetch(specsUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data: { apis: SpecRow[] }) => live && setSpecs(data.apis))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [specsUrl]);

  const set = (patch: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setShown(PAGE_SIZE);
  };

  const { q, kind, category, provider, auth, pricing } = filters;
  const query = useDeferredValue(q);

  const allAddons = useMemo(() => addonEntries(addons), [addons]);
  const allSpecs = useMemo(() => specEntries(specs ?? []), [specs]);
  const ready = useMemo(() => new Map(addons.map((a) => [a.slug, a.title])), [addons]);
  const logos = useMemo(() => providerLogos(addons, specs ?? []), [addons, specs]);
  const providerMark = (name: string) => {
    if (!name) return <Globe size={18} strokeWidth={1.75} />;
    const mark = logos.get(name);
    // keyed, so one logo that failed to load does not leave initials on the next
    return <Mark key={mark?.logo ?? name} title={name} logo={mark?.logo} external={mark?.external} />;
  };
  const foundAddons = useMemo(() => search(allAddons, query), [allAddons, query]);
  const foundSpecs = useMemo(() => search(allSpecs, query), [allSpecs, query]);

  const inCategory = (e: Entry<unknown>) => !category || e.categories.includes(category);
  const byProvider = (e: Entry<unknown>) => !provider || e.provider === provider;
  const byExtras = ({ row }: Entry<SpecRow>) =>
    (!auth || (row.auth ?? []).includes(auth)) &&
    (!pricing || (pricing === 'free-tier' ? !!row.freeTier : row.pricingModel === pricing));

  const addonHits = foundAddons.filter((e) => inCategory(e) && byProvider(e));
  const specHits = foundSpecs.filter((e) => inCategory(e) && byProvider(e) && byExtras(e));
  /* Where a service has both, the addon is the result and the spec hangs off it. A spec is only folded away
     while its addon is actually on screen, so no filter can lose it. */
  const listed = new Set(addonHits.map((e) => e.row.slug));
  const unfolded = specHits.filter((e) => !e.row.addon || !listed.has(e.row.addon));

  const addonResults = kind === 'connectors' ? [] : addonHits;
  const specResults = kind === 'addons' ? [] : kind === 'connectors' ? specHits : unfolded;
  const total = addonResults.length + specResults.length;
  const loading = !specs && !failed;
  const banded = !q.trim() && !category && !provider;

  const counts = { all: addonHits.length + unfolded.length, addons: addonHits.length, connectors: specHits.length };

  /* ── filter options, each counted without its own filter ─────────────── */
  const withAddons = kind !== 'connectors';
  const withSpecs = kind !== 'addons';
  const categoryCounts = tally(withAddons ? foundAddons.filter(byProvider) : [], (e) => e.categories, new Map());
  tally(withSpecs ? foundSpecs.filter((e) => byProvider(e) && byExtras(e)) : [], (e) => e.categories, categoryCounts);
  const providerCounts = tally(withAddons ? foundAddons.filter(inCategory) : [], (e) => (e.provider ? [e.provider] : []), new Map());
  tally(withSpecs ? foundSpecs.filter((e) => inCategory(e) && byExtras(e)) : [], (e) => (e.provider ? [e.provider] : []), providerCounts);
  const options = (m: Map<string, number>, label: (v: string) => string) =>
    [...m].map(([v, n]): Option => [v, label(v), n]).sort((a, b) => a[1].localeCompare(b[1]));

  const authOptions = kind === 'connectors'
    ? [...tally(allSpecs, (e) => e.row.auth ?? [], new Map())]
        .sort((a, b) => b[1] - a[1])
        .map(([v, n]): Option => [v, AUTH_LABELS[v] ?? v, n])
    : [];
  const pricingOptions = kind === 'connectors'
    ? [...tally(allSpecs, (e) => [...(e.row.freeTier ? ['free-tier'] : []), ...(e.row.pricingModel ? [e.row.pricingModel] : [])], new Map())]
        .sort((a, b) => b[1] - a[1])
        .map(([v, n]): Option => [v, PRICING_LABELS[v] ?? v, n])
    : [];

  const bands: WallBand[] = [];
  if (banded) {
    const groups = new Map<string, Entry<AddonRow>[]>();
    for (const e of addonResults) groups.set(e.categories[0], [...(groups.get(e.categories[0]) ?? []), e]);
    for (const [key, items] of groups) bands.push({ key, label: categoryLabel(key), items: items.map(addonItem) });
    bands.sort((a, b) => a.label.localeCompare(b.label));
  }

  const topAddon = (q.trim() && addonResults[0]?.row.slug) || 'stripe';
  const topSpec = (q.trim() && specResults[0]?.row.name) || 'xero.com:xero_accounting';
  const totalFunctions = useMemo(() => addons.reduce((sum, a) => sum + a.functionCount, 0), [addons]);

  return (
    <Layout>
      <PaperPage>
        <Section style={{ padding: '56px 0 28px' }}>
          <Wrap wide>
            <H1>Find your service.</H1>
            <Lead>
              One search for both. An <strong>addon</strong> is already built, so you install it.
              A <strong>connector</strong> is an OpenAPI spec, and Pikku generates the addon from it.
            </Lead>
            <p className={styles.tally}>
              {plural(addons.length, 'addon')} · {plural(totalFunctions, 'function')}
              {specs && ` · ${plural(specs.length, 'connector')}`}
            </p>

            <search className={styles.searchArea}>
              <input
                type="search"
                className={wall.search}
                placeholder="Stripe, Slack, send an email…"
                value={q}
                onChange={(e) => set({ q: e.target.value })}
                aria-label="Search addons and connectors"
                autoComplete="off"
                spellCheck={false}
              />
              <div className={styles.filterRow}>
                <div className={wall.segments} role="group" aria-label="Show">
                  {([['all', 'All'], ['addons', 'Addons'], ['connectors', 'Connectors']] as [Kind, string][]).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={wall.segment}
                      aria-pressed={kind === key}
                      onClick={() => set({ kind: key, ...(key === 'connectors' ? {} : { auth: '', pricing: '' }) })}
                    >
                      {label}
                      <span className={wall.segmentCount}>
                        {key !== 'addons' && !specs ? '…' : counts[key].toLocaleString('en-US')}
                      </span>
                    </button>
                  ))}
                </div>
                <Combobox label="Filter by category" noun="category" any="Any category" value={category} valueLabel={categoryLabel(category)} options={options(categoryCounts, categoryLabel)} onChange={(v) => set({ category: v })} icon={categoryMark} busy={loading && withSpecs ? 'Loading connectors…' : undefined} />
                <Combobox label="Filter by provider" noun="provider" any="Any provider" value={provider} valueLabel={provider} options={options(providerCounts, (v) => v).sort((a, b) => b[2] - a[2] || a[1].localeCompare(b[1]))} onChange={(v) => set({ provider: v })} icon={providerMark} busy={loading && withSpecs ? 'Loading connectors…' : undefined} />
                {kind === 'connectors' && (
                  <>
                    <Combobox label="Filter by authentication" noun="auth type" any="Any auth" value={auth} valueLabel={AUTH_LABELS[auth] ?? auth} options={authOptions} onChange={(v) => set({ auth: v })} />
                    <Combobox label="Filter by pricing" noun="pricing model" any="Any pricing" value={pricing} valueLabel={PRICING_LABELS[pricing] ?? pricing} options={pricingOptions} onChange={(v) => set({ pricing: v })} />
                  </>
                )}
              </div>
            </search>
            <p className={styles.srOnly} aria-live="polite">
              {plural(addonResults.length, 'addon')}, {loading ? 'connectors loading' : plural(specResults.length, 'connector')}
            </p>
          </Wrap>
        </Section>

        <Section variant="alt" style={{ padding: '36px 0 72px' }}>
          <Wrap wide>
            {addonResults.length > 0 && (
              <section aria-label="Addons">
                <SectionTitle
                  id="addons"
                  title="Addons"
                  count={addonResults.length}
                  text="Already built. Install one:"
                  command={`pikku addons add ${topAddon}`}
                />
                {specResults.length > 0 && addonResults.length > 12 && (
                  <p className={styles.jump}>
                    <a href="#connectors">Skip to {plural(specResults.length, 'connector')}</a>
                  </p>
                )}
                {banded
                  ? bands.map((band) => <Band band={band} key={band.key} />)
                  : <Tiles items={addonResults.map(addonItem)} />}
              </section>
            )}

            {kind !== 'addons' && (specResults.length > 0 || loading || failed) && (
              <section aria-label="Connectors" className={addonResults.length ? styles.kindNext : undefined}>
                <SectionTitle
                  id="connectors"
                  title="Connectors"
                  count={specs ? specResults.length : undefined}
                  text="An OpenAPI spec. Generate the addon from it:"
                  command={`pikku addons add ${shellArg(topSpec)}`}
                />
                {loading && <p className={styles.notice} role="status">Loading connectors…</p>}
                {failed && (
                  <p className={styles.notice} role="alert">
                    The connectors could not be loaded. Reload the page to try again.
                  </p>
                )}
                <Tiles items={specResults.slice(0, shown).map(specItem(ready))} />
                {shown < specResults.length && (
                  <button type="button" className={wall.moreBtn} onClick={() => setShown((n) => n + PAGE_SIZE)}>
                    Show {Math.min(PAGE_SIZE, specResults.length - shown)} more
                  </button>
                )}
              </section>
            )}

            {total === 0 && (kind === 'addons' || (!loading && !failed)) && (
              <div className={wall.empty}>
                <p className={wall.emptyTitle}>
                  No {kind === 'addons' ? 'addon' : kind === 'connectors' ? 'connector' : 'addon or connector'} matches
                  {q.trim() ? ` “${q.trim()}”` : ' these filters'}.
                </p>
                <p className={wall.emptyBody}>
                  Have an OpenAPI spec for it? Generate the addon from your own file, with{' '}
                  <code>--auth user</code>, <code>shared</code> or <code>none</code>:
                </p>
                <code className={styles.kindCommand}>pikku addons add ./openapi.json --auth shared</code>
                <div className={wall.emptyActions}>
                  {kind !== 'all' && counts.all > 0 && (
                    <button type="button" className={wall.reset} onClick={() => set({ kind: 'all', auth: '', pricing: '' })}>
                      Show everything that matches ({counts.all.toLocaleString('en-US')})
                    </button>
                  )}
                  <button type="button" className={wall.reset} onClick={() => set({ ...NONE, kind })}>
                    Clear search and filters
                  </button>
                  <Link className={wall.reset} to="/docs/addon/creating#openapi-generation">
                    How generation works
                  </Link>
                </div>
              </div>
            )}
          </Wrap>
        </Section>
      </PaperPage>
    </Layout>
  );
}
