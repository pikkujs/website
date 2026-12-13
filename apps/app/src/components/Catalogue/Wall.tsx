import React, { useState } from 'react';
import Link from '@/components/site/Link';
import useBaseUrl from '@/components/site/useBaseUrl';
import styles from './wall.module.css';

/** One thing on the wall: an addon (already built) or a connector (an OpenAPI spec). */
export interface WallItem {
  id: string;
  kind: 'addon' | 'connector';
  title: string;
  /** The line under the name: a package name, or a spec name. */
  subtitle?: string;
  /** A function or operation count. */
  meta?: string;
  /** The other way to get the same service: a ready addon's spec, or a spec's ready addon. */
  also?: { label: string; title: string; href: string }[];
  logo?: string;
  href: string;
  /** Absolute, already-hosted logo URLs skip useBaseUrl. */
  externalLogo?: boolean;
}

export interface WallBand {
  key: string;
  label: string;
  items: WallItem[];
}

const initials = (title: string) =>
  title.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || '??';

export function Mark({
  title,
  logo,
  large = false,
  external = false,
}: {
  title: string;
  logo?: string;
  large?: boolean;
  external?: boolean;
}): React.ReactNode {
  const hosted = useBaseUrl(logo && !external ? logo : '/');
  const src = external ? logo : hosted;
  const size = large ? 40 : 20;
  /* A good share of the catalogue's logos are apis.guru cache URLs that no
     longer resolve. Left alone the browser paints its broken-image glyph, so
     fall back to the initials the tile would have shown anyway. */
  const [broken, setBroken] = useState(false);
  return (
    <span className={large ? `${styles.mark} ${styles.markLarge}` : styles.mark}>
      {logo && !broken ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          width={size}
          height={size}
          onError={() => setBroken(true)}
          onLoad={(e) => {
            // apis.guru also answers 200 with that "no logo" drawing under a real-looking URL; its size gives it away
            const { naturalWidth, naturalHeight } = e.currentTarget;
            if (logo.includes('api.apis.guru') && naturalWidth === 250 && naturalHeight === 150) setBroken(true);
          }}
        />
      ) : (
        <span className={styles.initials}>{initials(title)}</span>
      )}
    </span>
  );
}

export function Tile({ item }: { item: WallItem }): React.ReactNode {
  return (
    <div className={styles.tile} data-kind={item.kind}>
      {/* The name is clamped to two lines in the tile, so carry the full one. */}
      <Link className={styles.tileMain} to={item.href} title={item.title}>
        <span className={styles.tileTop}>
          <Mark title={item.title} logo={item.logo} external={item.externalLogo} />
          <span className={styles.kind}>{item.kind === 'addon' ? 'Addon' : 'Connector'}</span>
        </span>
        <span className={styles.tileText}>
          <span className={styles.tileName}>{item.title}</span>
          {item.subtitle && <span className={styles.tileSub}>{item.subtitle}</span>}
          {item.meta && <span className={styles.tileMeta}>{item.meta}</span>}
        </span>
      </Link>
      {item.also && (
        <span className={styles.also}>
          {item.also.map((link) => (
            <Link key={link.href} to={link.href} title={link.title} aria-label={`${link.label}: ${link.title}`}>
              {link.label}
            </Link>
          ))}
        </span>
      )}
    </div>
  );
}

export function Tiles({ items }: { items: WallItem[] }): React.ReactNode {
  return (
    <ul className={styles.tiles}>
      {items.map((item) => (
        <li key={item.id}>
          <Tile item={item} />
        </li>
      ))}
    </ul>
  );
}

export function Band({ band }: { band: WallBand }): React.ReactNode {
  return (
    <section className={styles.band}>
      <div className={styles.bandHead}>
        <h3 className={styles.bandName}>{band.label}</h3>
        <span className={styles.bandRule} />
        <span className={styles.bandCount}>{band.items.length}</span>
      </div>
      <Tiles items={band.items} />
    </section>
  );
}

export { styles as wall };
