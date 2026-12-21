import type { CSSProperties, ReactElement } from 'react';

// Plan key rendered from a legend JSON file (see content/constraints-plan-key.json).
// Swatch shapes follow the design handoff; colours come from the source drawing.

type Item = {
  label: string; note?: string; type: string; color?: string; webColor?: string; width?: number;
  code?: string; angle?: number; spacing?: number; shape?: string; fill?: string; stroke?: string; warning?: string;
};
export type PlanKeyData = { source: { title: string; drawingNo: string; revision: string; author: string }; groups: { id: string; title: string; items: Item[] }[] };

function Swatch({ it }: { it: Item }) {
  const c = it.color ?? '#1a1a1a';
  const box: CSSProperties = { width: 56, height: 28, flex: 'none', border: '1px solid var(--gl-stone-300)', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' };
  switch (it.type) {
    case 'line': return <span style={box}><span style={{ width: 42, height: it.width ?? 2, background: c }} /></span>;
    case 'dashed': return <span style={box}><span style={{ width: 42, borderTop: `${it.width ?? 2}px dashed ${c}` }} /></span>;
    case 'coded-line':
    case 'coded-dashed': {
      const rule: CSSProperties = it.type === 'coded-dashed' ? { flex: 1, borderTop: `1.5px dashed ${c}` } : { flex: 1, height: 1.5, background: c };
      return (
        <span style={{ ...box, gap: 3, padding: '0 4px' }}>
          <span style={rule} />
          <span style={{ fontSize: 8, fontWeight: 700, lineHeight: 1, color: it.webColor ?? c, whiteSpace: 'nowrap' }}>{it.code}</span>
          <span style={rule} />
        </span>
      );
    }
    case 'fill': return <span style={{ ...box, background: c }} />;
    case 'hatch': return <span style={{ ...box, background: `repeating-linear-gradient(${it.angle ?? 45}deg, ${c} 0 1px, #fff 1px ${it.spacing ?? 4}px)` }} />;
    case 'circle': return <span style={box}><span style={{ width: 20, height: 20, borderRadius: '50%', background: c }} /></span>;
    case 'circle-dashed': return <span style={box}><span style={{ width: 20, height: 20, borderRadius: '50%', border: `1.5px dashed ${c}` }} /></span>;
    case 'marker': {
      let mark: ReactElement;
      if (it.shape === 'square-ringed') mark = <span style={{ width: 10, height: 10, background: c, boxShadow: `0 0 0 2px #fff, 0 0 0 3.5px ${c}` }} />;
      else if (it.shape === 'rect') mark = <span style={{ width: 12, height: 10, background: it.fill, border: `1.5px solid ${it.stroke}` }} />;
      else if (it.shape === 'triangle-up') mark = <svg width="22" height="16" viewBox="0 0 22 16"><path d="M11 0 22 16H0z" fill={c} /></svg>;
      else mark = <svg width="10" height="12" viewBox="0 0 10 12"><path d="M0 0 10 6 0 12z" fill={c} /></svg>;
      return <span style={box}>{mark}</span>;
    }
    default: return <span style={box} />;
  }
}

export function PlanKey({ data, title = 'Key' }: { data: PlanKeyData; title?: string }) {
  const s = data.source;
  return (
    <section className="plan-key-full" aria-label={`${title}: ${s.title}`}>
      <h3>{title}</h3>
      <div className="plan-key-full__groups">
        {data.groups.map((g) => (
          <div key={g.id}>
            <h4>{g.title}</h4>
            <ul>
              {g.items.map((it, i) => (
                <li key={i}>
                  <span aria-hidden="true"><Swatch it={it} /></span>
                  <span>{it.label}{it.note && <span className="plan-key-full__note"> ({it.note})</span>}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
