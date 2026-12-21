export interface CheckboxProps { label?: React.ReactNode; checked?: boolean; defaultChecked?: boolean; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; disabled?: boolean; name?: string; value?: string; style?: React.CSSProperties; }
export declare function Checkbox(props: CheckboxProps): JSX.Element;
