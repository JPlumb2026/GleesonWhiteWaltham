// Everything specific to this development lives here.
// A value set to null is unconfirmed: the pages show it as a highlighted placeholder (see components/Tbc.tsx and the
// helpers at the bottom of components/consult/Sections.tsx), and a production build of the full site fails until it is set.

/**
 * Holding mode: only the holding page is shown and every other route redirects to it.
 * On by default; set NEXT_PUBLIC_SITE_MODE=live in Vercel (and redeploy) to publish the full site.
 */
export const HOLDING = process.env.NEXT_PUBLIC_SITE_MODE !== 'live';

export const site = {
  name: 'Land east of Waltham Road',
  /** Part of the name picked out in mint in the hero (must appear in `name`, or it is appended after a comma). */
  highlight: 'Waltham Road',
  /** Shown in the mint bar under the header on the holding page, e.g. "Land east of Waltham Road, White Waltham, SL6". */
  locationLine: null as string | null,

  /** Local planning authority that would decide any application, e.g. "the Royal Borough of Windsor and Maidenhead". */
  council: null as string | null,

  /** Feedback closing date (ISO). Closes at midnight at the end of this day. null = unconfirmed (shown as a placeholder). */
  closesAt: null as string | null,
  /** Consultation dates as worded on the boards, e.g. "3pm Tuesday 3 November 2026" / "midnight Tuesday 17 November 2026". */
  opens: null as string | null,
  closes: null as string | null,

  contact: {
    /** Project inbox, e.g. "walthamroad@devcomms.co.uk". */
    email: null as string | null,
    /** DevComms freephone and freepost: confirm they apply to this project. */
    phone: '0800 080 3299' as string | null,
    freepost: 'FREEPOST DEVCOMMS' as string | null,
  },

  /** Pin for the site location maps (approximate centre of the site). null hides the maps. */
  sitePin: null as null | { lat: number; lng: number },

  exhibition: {
    date: null as string | null,
    venue: null as string | null,
    sessions: [] as string[],
    /** Google Maps embed URL for the venue (Share → Embed a map). null hides the map. */
    mapEmbed: null as string | null,
  },

  /** Used by the holding page footer only. */
  dataController: 'Gleeson Land',
  dataProcessor: 'Development Communications Limited (DevComms)',
};

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
}

export function isClosed(now = new Date()) {
  return site.closesAt !== null && now > new Date(site.closesAt + 'T23:59:59Z');
}
