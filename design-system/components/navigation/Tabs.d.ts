export interface TabsProps { items: (string | { value: string; label: string; eyebrow?: string })[]; value?: string; defaultValue?: string; onChange?: (v: string) => void; variant?: 'underline' | 'pill' | 'segment'; style?: React.CSSProperties; }
export declare function Tabs(props: TabsProps): JSX.Element;
