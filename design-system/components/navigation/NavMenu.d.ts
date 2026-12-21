export interface NavMenuProps { items: (string | { label: string; href?: string })[]; onSelect?: (item: any) => void; align?: 'center' | 'left'; style?: React.CSSProperties; }
export declare function NavMenu(props: NavMenuProps): JSX.Element;
