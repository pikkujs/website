import React from 'react';
import Link from '@/components/site/Link';
import Layout from '@/components/site/Layout';
import { featureGroups, type FeatureGroupData } from '@/components/site/nav-data';
import { Check, Copy } from 'lucide-react';
import '@/components/Story/story.css';
import './features.css';

const DESCRIPTION = 'Everything Pikku gives you in one list: functions, what Pikku runs for you, addons, database, apps, every way to call them, security, testing, and where to ship.';

const pig = (g: FeatureGroupData) => ({ '--pig': g.pig }) as React.CSSProperties;

function Hero() {
  return (
    <section className="ft-hero" aria-labelledby="h-hero">
      <div className="sh-wrap">
        <h1 id="h-hero" className="display ft-h1">Everything Pikku gives you.</h1>
        <p className="ft-lede">Nine groups, the same ones as the homepage. Each line says what a feature does and takes you to the page about it.</p>
      </div>
    </section>
  );
}

/** Stays under the site header while the list scrolls, so any group is one click away. */
function Jump() {
  return (
    <nav className="ft-bar" aria-label="Feature groups">
      <ul className="sh-wrap ft-jump">
        {featureGroups.map((g) => (
          <li key={g.id} style={pig(g)}><a href={`#${g.id}`}>{g.short ?? g.title}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function Group({ g }: { g: FeatureGroupData }) {
  return (
    <section id={g.id} className="ft-group" aria-labelledby={`h-${g.id}`} style={pig(g)}>
      <div className="ft-group-head">
        {g.id === 'call' && <span id="wires" className="ft-alias" />}
        <h2 id={`h-${g.id}`} className="display">{g.title}</h2>
        <p>{g.text}</p>
      </div>
      <ul className="ft-entries">
        {g.entries.map((e) => {
          const Icon = e.icon;
          return (
            <li key={e.id}>
              <Link to={e.url} className="ft-entry">
                <span className="ft-icon" aria-hidden="true"><Icon size={19} /></span>
                <span className="ft-words">
                  <span className="ft-name">
                    <span className="ft-name-text">{e.label}</span>
                    {e.badge && <span className="ft-badge">{e.badge}</span>}
                  </span>
                  <span className="ft-desc">{e.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Start() {
  const cmd = 'bun create pikku@latest';
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="sh-close" aria-labelledby="h-close">
      <div className="sh-wrap sh-close-inner">
        <h2 id="h-close" className="display sh-close-h">Pick a wire. Start building.</h2>
        <p className="ft-lead">Scaffold a new project in seconds — you’ll have a function running across protocols in under 5 minutes.</p>
        <button type="button" className="ft-cmd" onClick={copy} aria-label={copied ? 'Copied' : `Copy command: ${cmd}`}>
          <span>$ {cmd}</span>
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        </button>
        <div className="sh-actions ft-actions">
          <Link to="/getting-started" className="btn-ink">Start building</Link>
          <Link to="https://github.com/pikkujs/pikku" className="btn-line">GitHub</Link>
        </div>
      </div>
    </section>
  );
}

export default function FeaturesPage(): React.ReactNode {
  return (
    <Layout title="Features" description={DESCRIPTION}>
      <div className="sh ft">
        <Hero />
        <Jump />
        <div className="sh-wrap ft-index">
          {featureGroups.map((g) => <Group key={g.id} g={g} />)}
        </div>
        <Start />
      </div>
    </Layout>
  );
}
