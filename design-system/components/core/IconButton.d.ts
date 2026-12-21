export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide icon name */ icon: string;
  /** Accessible label (also tooltip) */ label: string;
  variant?: 'outline' | 'solid' | 'plain';
  size?: number;
  active?: boolean;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
