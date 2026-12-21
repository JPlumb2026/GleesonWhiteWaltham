'use client';
import { useId, useState, type ReactNode } from 'react';
import { Icon } from '@/components/ds/Icon';

/** A row of actions (links passed as `actions`) plus a button that opens `panel` below them. */
export function ActionsWithDisclosure({ actions, label, panel }: { actions: ReactNode; label: string; panel: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {actions}
        <button type="button" className="gl-btn gl-btn--md gl-btn--onDark" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {label}<Icon name={open ? 'chevron-up' : 'chevron-down'} size={18} />
        </button>
      </div>
      <div id={id} hidden={!open} style={{ marginTop: 24 }}>{panel}</div>
    </>
  );
}
