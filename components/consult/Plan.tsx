import type { ReactNode } from 'react';
import { Icon } from '@/components/ds/Icon';
import { TbcNote } from '@/components/Tbc';

/** OS mapping credit required on the Stantec plans (Boards 2 to 5). */
export const OS_CREDIT = '© Crown copyright and database rights. Ordnance Survey Licence No. 100019279.';

/**
 * A plan or map: the image links to the full-size file (pinch or zoom there), with a caption, a credit line,
 * an optional live-text legend and any licence or sign-off notes still outstanding.
 */
export function PlanFigure({ src, width, height, alt, caption, credit, legend, notes = [] }: {
  src: string; width: number; height: number; alt: string; caption?: ReactNode; credit?: string; legend?: ReactNode; notes?: string[];
}) {
  return (
    <figure className="plan">
      <a href={src} target="_blank" rel="noopener" className="plan__image" aria-label={`Open full-size image: ${alt}`}>
        <img src={src} width={width} height={height} alt={alt} loading="lazy" />
        <span className="plan__zoom" aria-hidden="true"><Icon name="zoom-in" size={16} />Full size</span>
      </a>
      <figcaption>
        {legend}
        {caption && <div className="plan__caption">{caption}</div>}
        {credit && <div className="plan__credit">{credit}</div>}
        {notes.map((n) => <div key={n}><TbcNote>{n}</TbcNote></div>)}
      </figcaption>
    </figure>
  );
}

export type LegendItem = { swatch: ReactNode; label: string };

/** Plan key rebuilt as live text, so it stays readable on mobile and doesn't rely on colour alone. */
export function Legend({ items, label = 'Plan key' }: { items: LegendItem[]; label?: string }) {
  return (
    <ul className="plan-key" aria-label={label}>
      {items.map((it) => <li key={it.label}><span aria-hidden="true">{it.swatch}</span>{it.label}</li>)}
    </ul>
  );
}

// Swatches (40 × 20 SVG) matching the symbols on the plans.
const svg = (children: ReactNode) => <svg viewBox="0 0 40 20">{children}</svg>;
export const swatch = {
  line: (color: string, width = 3, dash?: string) => svg(<line x1="2" y1="10" x2="38" y2="10" stroke={color} strokeWidth={width} strokeDasharray={dash} />),
  dots: (color: string) => svg(<line x1="3" y1="10" x2="38" y2="10" stroke={color} strokeWidth={3} strokeLinecap="round" strokeDasharray="0 6" />),
  fill: (color: string) => svg(<rect x="2" y="2" width="36" height="16" rx="3" fill={color} />),
  arrow: (color: string) => svg(<path d="M3 7h24V3l10 7-10 7v-4H3z" fill={color} />),
  play: svg(<><circle cx="20" cy="10" r="8.5" fill="#e5308a" /><circle cx="16.5" cy="9" r="1.6" fill="#fff" /><circle cx="23.5" cy="9" r="1.6" fill="#fff" /><path d="M13 13h14" stroke="#fff" strokeWidth="1.6" /></>),
  bus: svg(<><circle cx="20" cy="10" r="8.5" fill="#e8781c" /><rect x="15.5" y="5.5" width="9" height="8" rx="1.5" fill="#fff" /><rect x="16.8" y="7" width="6.4" height="3" fill="#e8781c" /><rect x="15.5" y="13" width="2.4" height="2" fill="#fff" /><rect x="22.1" y="13" width="2.4" height="2" fill="#fff" /></>),
};
