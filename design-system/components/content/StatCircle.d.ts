/**
 * Key figure with a thin forest-outline circle icon (mint line icon), bold value and short explanation.
 */
export interface StatCircleProps { /** Lucide icon name */ icon?: string; /** brand icon PNG (preferred), e.g. assets/icons/energy-savings.png */ image?: string; /** e.g. "£618" */ value: string; label: string; style?: React.CSSProperties; }
export declare function StatCircle(props: StatCircleProps): JSX.Element;
