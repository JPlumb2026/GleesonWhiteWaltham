import type { InputHTMLAttributes, ReactNode } from 'react';

/** Native checkbox/radio restyled in globals.css (.gl-check) so keyboard and screen readers work unchanged. */
export function Checkbox({ label, ...rest }: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="gl-check"><input type="checkbox" {...rest} /><span>{label}</span></label>;
}

export function Radio({ label, ...rest }: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="gl-check gl-check--radio"><input type="radio" {...rest} /><span>{label}</span></label>;
}
