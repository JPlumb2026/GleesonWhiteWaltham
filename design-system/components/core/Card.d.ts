export interface CardProps extends React.HTMLAttributes<HTMLDivElement> { padding?: number | string; elevated?: boolean; tone?: 'default' | 'muted' | 'accent' | 'inverse'; interactive?: boolean; }
export declare function Card(props: CardProps): JSX.Element;
