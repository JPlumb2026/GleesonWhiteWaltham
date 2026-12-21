import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'inverse' | 'ghost' | 'brand' | 'onDark' | 'slate';
type Common = { variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg'; iconLeft?: string; iconRight?: string; fullWidth?: boolean; children: ReactNode; className?: string; 'aria-current'?: 'page' };

// Visual states (hover, press, focus) live in app/globals.css under .gl-btn, so this works as a server component.
function classes({ variant = 'primary', size = 'md', fullWidth, className }: Common) {
  return ['gl-btn', `gl-btn--${variant}`, `gl-btn--${size}`, fullWidth && 'gl-btn--full', className].filter(Boolean).join(' ');
}

function Inner({ iconLeft, iconRight, size, children }: Common) {
  const s = size === 'sm' ? 16 : 18;
  return (<>{iconLeft && <Icon name={iconLeft} size={s} />}{children}{iconRight && <Icon name={iconRight} size={s} />}</>);
}

export function Button(props: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  const { variant, size, iconLeft, iconRight, fullWidth, children, className, ...rest } = props;
  return <button {...rest} className={classes(props)}><Inner {...props} /></button>;
}

/** A link styled as a Button. Use for navigation instead of onClick + location.href. */
export function ButtonLink(props: Common & { href: string }) {
  const external = /^https?:/.test(props.href);
  return external
    ? <a href={props.href} className={classes(props)} target="_blank" rel="noopener"><Inner {...props} /></a>
    : <Link href={props.href} className={classes(props)} aria-current={props['aria-current']}><Inner {...props} /></Link>;
}
