import type { CSSProperties } from 'react';

export type IconProps = { name: string; size?: number; color?: string; style?: CSSProperties };

/** Lucide outline icon rendered as a CSS mask, so it inherits currentColor. */
export function Icon({ name, size = 20, color = 'currentColor', style }: IconProps) {
  const url = `https://unpkg.com/lucide-static@0.460.0/icons/${name}.svg`;
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-block', flex: 'none', width: size, height: size, background: color, WebkitMask: `url(${url}) center/contain no-repeat`, mask: `url(${url}) center/contain no-repeat`, ...style }}
    />
  );
}
