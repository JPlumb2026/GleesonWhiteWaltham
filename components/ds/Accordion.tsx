'use client';
import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from './Icon';

/** `id` (optional) makes the item linkable: /page#id opens it and scrolls to it. */
export type AccordionItem = { title: string; content: ReactNode; id?: string };

export function Accordion({ items, dark, size = 'md', defaultOpen = -1, multiple, style }: { items: AccordionItem[]; dark?: boolean; size?: 'md' | 'lg'; defaultOpen?: number; multiple?: boolean; style?: CSSProperties }) {
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 ? [defaultOpen] : []);
  const uid = useId();
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));

  useEffect(() => {
    const fromHash = () => {
      const i = items.findIndex((it) => it.id && '#' + it.id === window.location.hash);
      if (i < 0) return;
      setOpen((o) => (o.includes(i) ? o : multiple ? [...o, i] : [i]));
      requestAnimationFrame(() => document.getElementById(items[i].id!)?.scrollIntoView({ block: 'start' }));
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [items, multiple]);

  const line = dark ? 'rgba(255,255,255,.22)' : 'var(--border-divider)';
  const ink = dark ? '#fff' : 'var(--gl-forest-900)';
  return (
    <div className={'gl-accordion' + (dark ? ' gl-accordion--dark' : '')} style={{ borderTop: '1px solid ' + line, ...style }}>
      {items.map((it, i) => {
        const isOpen = open.includes(i);
        const panel = `${uid}-${i}`;
        return (
          <div key={i} id={it.id} style={{ borderBottom: '1px solid ' + line, scrollMarginTop: 100 }}>
            <h2 style={{ margin: 0, fontSize: 'inherit', fontWeight: 'inherit', letterSpacing: 'normal' }}>
              <button type="button" className="gl-accordion__btn" data-open={isOpen || undefined} onClick={() => toggle(i)} aria-expanded={isOpen} aria-controls={panel}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: size === 'lg' ? '16px 0' : '14px 0', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', textAlign: 'left', color: ink }}>
                <span style={{ fontSize: size === 'lg' ? 'clamp(19px, 2.2vw, 26px)' : 18, fontWeight: 700, lineHeight: 1.25 }}>{it.title}</span>
                <span className="gl-accordion__icon"><Icon name={isOpen ? 'x' : 'plus'} size={20} /></span>
              </button>
            </h2>
            <div id={panel} hidden={!isOpen} className="gl-accordion__panel" style={{ padding: '4px 0 32px', fontSize: 16, lineHeight: 1.65, color: dark ? '#fff' : 'var(--text-heading)' }}>{it.content}</div>
          </div>
        );
      })}
    </div>
  );
}
