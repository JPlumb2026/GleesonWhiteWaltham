export interface DialogProps { open: boolean; title: React.ReactNode; onClose?: () => void; children?: React.ReactNode; footer?: React.ReactNode; width?: number; /** render without overlay (for docs) */ inline?: boolean; }
export declare function Dialog(props: DialogProps): JSX.Element | null;
