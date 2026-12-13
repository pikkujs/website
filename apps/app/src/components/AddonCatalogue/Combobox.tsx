import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import styles from './combobox.module.css';

export type Option = [value: string, label: string, count: number];

/** Every row is this tall (and `.option` says so too), which is what lets the list draw only what is in view. */
const ROW = 44;
const OVERSCAN = 4;
const WINDOW = 9 + OVERSCAN * 2;

const fold = (s: string) => s.toLowerCase().replace(/[-_]+/g, ' ').trim();

/** Names that start with what was typed come first, then words that do, then anything containing it. */
function matching(options: Option[], query: string): Option[] {
  const q = fold(query);
  if (!q) return options;
  const ranked: Option[][] = [[], [], []];
  for (const option of options) {
    const name = fold(option[1]);
    if (name.startsWith(q)) ranked[0].push(option);
    else if (name.split(/[\s.]+/).some((word) => word.startsWith(q))) ranked[1].push(option);
    else if (name.includes(q) || fold(option[0]).includes(q)) ranked[2].push(option);
  }
  return ranked.flat();
}

/** A searchable select: a button that opens a text box over a list. `''` is the "any" choice. */
export default function Combobox({ label, any, noun, value, valueLabel, options, onChange, icon, busy }: {
  /** What the control does, for screen readers. */
  label: string;
  any: string;
  /** Singular, for the search box and the empty state: "category", "provider". */
  noun: string;
  value: string;
  /** Name of the chosen value, which may have no matches and so be missing from `options`. */
  valueLabel: string;
  options: Option[];
  onChange: (value: string) => void;
  /** The mark left of a value; `''` asks for the "any" mark. */
  icon?: (value: string) => React.ReactNode;
  /** Shown under the list while more options are still on their way. */
  busy?: string;
}): React.ReactNode {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [top, setTop] = useState(0);
  const [list, setList] = useState<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  /* Tab has already moved on, so closing must not pull focus back. */
  const tabbedAway = useRef(false);

  const rows = useMemo(() => {
    if (!open) return [];
    const all: Option[] = value && !options.some(([v]) => v === value) ? [[value, valueLabel, 0], ...options] : options;
    const found = matching(all, query);
    return query.trim() ? found : [['', any, -1] as Option, ...found];
  }, [open, options, query, value, valueLabel, any]);
  const current = Math.min(active, rows.length - 1);

  const openChange = (next: boolean) => {
    if (next) {
      tabbedAway.current = false;
      setQuery('');
      setTop(0);
      const index = options.findIndex(([v]) => v === value);
      setActive(value ? Math.max(0, index + 1) : 0);
    }
    setOpen(next);
  };

  const choose = (next: string) => {
    setOpen(false);
    if (next !== value) onChange(next);
  };

  /* Keep the active row in view. */
  useLayoutEffect(() => {
    if (!list || current < 0) return;
    const y = current * ROW;
    if (y < list.scrollTop) list.scrollTop = y;
    else if (y + ROW > list.scrollTop + list.clientHeight) list.scrollTop = y + ROW - list.clientHeight;
  }, [list, current, query]);
  /* The popup is sized after its first paint, which can leave the chosen row below the fold. */
  useEffect(() => {
    if (!list) return;
    const frame = requestAnimationFrame(() => list.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [list]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    const last = rows.length - 1;
    const move: Record<string, number> = {
      ArrowDown: current + 1, ArrowUp: current - 1, PageDown: current + 6, PageUp: current - 6, Home: 0, End: last,
    };
    if (e.key in move) {
      e.preventDefault();
      setActive(Math.max(0, Math.min(last, move[e.key])));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (rows[current]) choose(rows[current][0]);
    } else if (e.key === 'Tab') {
      tabbedAway.current = true;
      trigger.current?.focus();
      setOpen(false);
    }
  };

  const start = Math.max(0, Math.min(Math.floor(top / ROW) - OVERSCAN, rows.length - WINDOW));
  const drawn = new Set(Array.from({ length: Math.min(WINDOW, rows.length - start) }, (_, i) => start + i));
  if (current >= 0) drawn.add(current); // aria-activedescendant has to point at something

  return (
    <Popover.Root open={open} onOpenChange={openChange}>
      <Popover.Anchor asChild>
        <div className={styles.control} data-icons={icon ? '' : undefined} data-set={value ? '' : undefined}>
          <Popover.Trigger asChild>
            <button
              ref={trigger}
              type="button"
              className={styles.trigger}
              aria-label={`${label}: ${value ? valueLabel : any}`}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                e.preventDefault();
                openChange(true);
              }}
            >
              {icon && <span className={styles.icon} aria-hidden="true">{icon(value)}</span>}
              <span className={styles.value}>{value ? valueLabel : any}</span>
              {!value && <ChevronDown className={styles.chevron} size={16} aria-hidden="true" />}
            </button>
          </Popover.Trigger>
          {value && (
            <button
              type="button"
              className={styles.clear}
              aria-label={`Clear ${noun}: back to ${any.toLowerCase()}`}
              onClick={() => {
                onChange('');
                trigger.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          className={styles.popup}
          align="start"
          sideOffset={6}
          collisionPadding={12}
          aria-label={label}
          tabIndex={-1}
          onKeyDown={onKeyDown}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            // On a touch screen the keyboard would cover the list, so it waits for a tap on the box.
            if (window.matchMedia('(pointer: coarse)').matches) (e.currentTarget as HTMLElement).focus();
            else input.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            if (tabbedAway.current) e.preventDefault();
          }}
        >
          <div className={styles.searchRow}>
            <Search size={16} aria-hidden="true" />
            <input
              ref={input}
              className={styles.input}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-autocomplete="list"
              aria-activedescendant={current >= 0 ? `${id}-${current}` : undefined}
              aria-label={`Search ${noun} options`}
              placeholder={`Search ${noun === 'category' ? 'categories' : `${noun}s`}…`}
              value={query}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="done"
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
                if (list) list.scrollTop = 0;
              }}
            />
          </div>
          <div ref={setList} className={styles.scroller} onScroll={(e) => setTop(e.currentTarget.scrollTop)}>
            <div id={`${id}-list`} role="listbox" aria-label={label} className={styles.list} style={{ height: rows.length * ROW }}>
              {[...drawn].sort((a, b) => a - b).map((i) => {
                const [v, text, count] = rows[i];
                return (
                  <div
                    key={v}
                    id={`${id}-${i}`}
                    role="option"
                    aria-selected={v === value}
                    aria-setsize={rows.length}
                    aria-posinset={i + 1}
                    data-active={i === current ? '' : undefined}
                    className={styles.option}
                    style={{ top: i * ROW }}
                    title={text}
                    onPointerMove={() => i !== current && setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(v)}
                  >
                    {icon && <span className={styles.icon} aria-hidden="true">{icon(v)}</span>}
                    <span className={styles.value}>{text}</span>
                    {count >= 0 && <span className={styles.count}>{count.toLocaleString('en-US')}</span>}
                    <span className={styles.check} aria-hidden="true">{v === value && <Check size={16} />}</span>
                  </div>
                );
              })}
            </div>
          </div>
          {rows.length === 0 && <p className={styles.note}>No {noun} matches “{query.trim()}”.</p>}
          {busy && <p className={styles.note}>{busy}</p>}
          <p className={styles.srOnly} role="status">
            {query.trim() ? `${rows.length} ${rows.length === 1 ? 'match' : 'matches'}` : ''}
          </p>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
