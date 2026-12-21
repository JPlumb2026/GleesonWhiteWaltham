// Everything specific to this development lives here.
// Unconfirmed copy is marked with <Tbc> in the pages (see components/Tbc.tsx), not here.

/**
 * Holding mode: only the holding page is shown and every other route redirects to it.
 * On by default; set NEXT_PUBLIC_SITE_MODE=live in Vercel (and redeploy) to publish the full site.
 */
export const HOLDING = process.env.NEXT_PUBLIC_SITE_MODE !== 'live';

export const site = {
  name: 'Land south of Stoke Hammond',
  village: 'Stoke Hammond',
  /** Shown in the mint bar under the header. */
  locationLine: 'Land south of Stoke Hammond and west of Leighton Road, MK17',

  /** Feedback closing date (ISO). Closes at midnight at the end of this day. null = unconfirmed (shown as a placeholder). */
  closesAt: '2026-11-17' as string | null,
  /** Consultation dates as worded on the boards. */
  opens: '3pm Tuesday 3 November 2026',
  closes: 'midnight Tuesday 17 November 2026',

  contact: {
    email: 'leightonroad@devcomms.co.uk',
    phone: '0800 080 3299',
    freepost: 'FREEPOST DEVCOMMS',
  },

  /** Pin for the "Site location" box on the holding page (approximate centre of the site). Set to null to hide the box. */
  sitePin: { lat: 51.95, lng: -0.714917 } as null | { lat: number; lng: number },

  exhibition: {
    date: 'Tuesday 3 November 2026',
    venue: 'Stoke Hammond Community Centre, Bragenham Side, Stoke Hammond, Milton Keynes MK17 9DB',
    sessions: ['3:30pm to 5:00pm, meeting room', '5:30pm to 8:00pm, main hall'],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3265.5662401880563!2d-0.7163756233529613!3d51.95621487191882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48765436277d0b55%3A0x5661b8cf1e72b05b!2sStoke%20Hammond%20Community%20Centre!5e1!3m2!1sen!2suk!4v1792062420820!5m2!1sen!2suk',
  },

  /** Used by the holding page footer only. */
  dataController: 'Gleeson Homes',
  dataProcessor: 'Development Communications Limited (DevComms)',

};

export const location = site.locationLine;

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
}

export function isClosed(now = new Date()) {
  return site.closesAt !== null && now > new Date(site.closesAt + 'T23:59:59Z');
}
