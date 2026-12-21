/**
 * Listing card for a housing development.
 * @startingPoint section="Property" subtitle="Development listing card" viewport="700x420"
 */
export interface DevelopmentCardProps { name: string; location: string; /** e.g. "£184,995" */ price: string; /** e.g. "2, 3 & 4 bed" */ bedrooms?: string; image?: string; badge?: string; saved?: boolean; onSave?: () => void; onClick?: () => void; style?: React.CSSProperties; }
export declare function DevelopmentCard(props: DevelopmentCardProps): JSX.Element;
