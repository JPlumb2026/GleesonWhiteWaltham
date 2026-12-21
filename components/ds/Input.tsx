import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Icon } from './Icon';

const labelS = { display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-heading)', marginBottom: 6 } as const;
const helpS = (err?: string) => ({ fontSize: 13, marginTop: 6, color: err ? 'var(--status-error)' : 'var(--text-muted)' });

type Field = { label?: string; hint?: string; error?: string };

export function Input({ label, hint, error, icon, id, ...rest }: Field & { icon?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const fid = id || auto;
  return (
    <div>
      {label && <label htmlFor={fid} style={labelS}>{label}</label>}
      <div className="gl-field" data-error={error ? true : undefined}>
        {icon && <Icon name={icon} size={18} />}
        <input id={fid} aria-invalid={!!error || undefined} aria-describedby={hint || error ? fid + '-help' : undefined} {...rest} />
      </div>
      {(hint || error) && <div id={fid + '-help'} style={helpS(error)}>{error || hint}</div>}
    </div>
  );
}

export function Textarea({ label, hint, error, id, ...rest }: Field & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const fid = id || auto;
  return (
    <div>
      {label && <label htmlFor={fid} style={labelS}>{label}</label>}
      <div className="gl-field gl-field--area" data-error={error ? true : undefined}>
        <textarea id={fid} rows={6} aria-invalid={!!error || undefined} aria-describedby={hint || error ? fid + '-help' : undefined} {...rest} />
      </div>
      {(hint || error) && <div id={fid + '-help'} style={helpS(error)}>{error || hint}</div>}
    </div>
  );
}
