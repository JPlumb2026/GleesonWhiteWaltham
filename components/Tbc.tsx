import type { ReactNode } from 'react';
import { HOLDING } from '@/content/site.config';

// Placeholders for copy that is [bracketed] in the website copy document: not yet confirmed, must not be published.
// On previews they render highlighted so they can't be missed. A production build of the full site fails while
// any remain, so the live domain keeps serving the previous (holding) deployment until they're resolved.

const blocking = process.env.VERCEL_ENV === 'production' && !HOLDING;

function guard(label: string) {
  if (blocking) throw new Error(`Unresolved placeholder on the live site: [${label}]. Replace it before going live.`);
}

/** Inline placeholder for a missing value, e.g. <Tbc>CLOSING DATE</Tbc>. */
export function Tbc({ children }: { children: string }) {
  guard(children);
  return <mark className="tbc">[{children}]</mark>;
}

/** A note to the team attached to publishable text, e.g. "Nexus to confirm wording". */
export function TbcNote({ children }: { children: string }) {
  guard(children);
  return <span className="tbc tbc--note" role="note">TBC: {children}</span>;
}

/** Plain-text version for metadata (page descriptions) where markup can't be used. */
export function tbcText(label: string) {
  guard(label);
  return `[${label}]`;
}

/** Placeholder for an image or plan that hasn't been supplied yet. */
export function ImagePlaceholder({ label, alt, ratio = '4 / 3', caption }: { label: string; alt: string; ratio?: string; caption?: ReactNode }) {
  guard(label);
  return (
    <figure style={{ margin: 0, display: 'grid', gap: 8 }}>
      <div className="tbc-image" style={{ aspectRatio: ratio }}>
        <strong>[IMAGE: {label}]</strong>
        <span>Alt text: {alt}</span>
      </div>
      {caption && <figcaption style={{ fontSize: 13, color: 'var(--text-muted)' }}>{caption}</figcaption>}
    </figure>
  );
}
