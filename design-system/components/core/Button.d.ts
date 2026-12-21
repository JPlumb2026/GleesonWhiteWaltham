/**
 * Rectangular (4px radius) bold action button, as on gleesonhomes.co.uk.
 * @startingPoint section="Core" subtitle="Site buttons — forest, green, slate" viewport="700x260"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'inverse' | 'ghost' | 'slate' | 'onDark' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  /** Lucide icon name */ iconLeft?: string;
  /** Lucide icon name */ iconRight?: string;
  fullWidth?: boolean;
}
export declare function Button(props: ButtonProps): JSX.Element;
