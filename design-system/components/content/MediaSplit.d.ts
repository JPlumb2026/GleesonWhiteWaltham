/**
 * Full-bleed half image / half text band (image flush to the edge, text column padded). Alternate imageSide down a page.
 */
export interface MediaSplitProps { image?: string; imageAlt?: string; /** default "left" */ imageSide?: 'left' | 'right'; /** "mist" = pale grey band */ tone?: 'white' | 'mist'; title?: string; /** green accent heading (first section of a page) */ accentTitle?: boolean; children?: React.ReactNode; style?: React.CSSProperties; }
export declare function MediaSplit(props: MediaSplitProps): JSX.Element;
