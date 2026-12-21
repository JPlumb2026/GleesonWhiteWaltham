export interface AccordionItem { title: React.ReactNode; content: React.ReactNode; }
/**
 * Hairline-divided expanding list. "+" becomes a filled circle on hover and a circled "×" when open.
 * @startingPoint section="Navigation" subtitle="Site accordion — light and on-forest" viewport="700x330"
 */
export interface AccordionProps { items: AccordionItem[]; /** on forest background */ dark?: boolean; size?: 'md' | 'lg'; defaultOpen?: number; multiple?: boolean; style?: React.CSSProperties; }
export declare function Accordion(props: AccordionProps): JSX.Element;
