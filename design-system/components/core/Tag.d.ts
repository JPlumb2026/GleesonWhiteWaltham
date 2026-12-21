export interface TagProps { /** Lucide icon */ icon?: string; selected?: boolean; onClick?: () => void; onRemove?: () => void; children: React.ReactNode; style?: React.CSSProperties; }
export declare function Tag(props: TagProps): JSX.Element;
