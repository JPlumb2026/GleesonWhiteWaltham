export interface ToastProps { tone?: 'success' | 'error' | 'info'; title?: React.ReactNode; children?: React.ReactNode; onClose?: () => void; style?: React.CSSProperties; }
export declare function Toast(props: ToastProps): JSX.Element;
