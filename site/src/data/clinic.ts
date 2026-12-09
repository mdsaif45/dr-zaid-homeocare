/**
 * Every clinic fact the site renders lives here.
 *
 * Verified values were read off the clinic signboard. Anything still unknown is
 * marked `TODO` and rendered as a visible placeholder rather than guessed —
 * inventing a registration number or a fee on a medical site is not acceptable.
 *
 * To finish the site, replace each TODO below. Nothing else needs editing.
 */

/** Marks a value that must be supplied before launch. */
export const TODO = (what: string) => `[${what}]`;

export const clinic = {
  name: "Dr. ZAID'S HOMEO CARE",
  nameBengali: 'ডাঃ জায়েদ হোমিও কেয়ার',
  tagline: 'Health for All',
  taglineBengali: 'স্বাস্থ্য সবার জন্য',

  doctor: {
    name: 'Dr. MD Zaid',
    qualification: 'B.H.M.S (WBUHS, Kolkata)',
    title: 'Homoeopathic Physician',
    /** TODO: state council registration number. */
    registrationNo: TODO('state council reg. no.'),
  },

  phone: '7979787290',
  phoneDisplay: '79797 87290',
  /** E.164, for tel: and wa.me links. */
  phoneIntl: '917979787290',
  email: 'mdzaid.620@gmail.com',

  social: {
    facebookPage: 'https://www.facebook.com/profile.php?id=61562718341064',
    facebookProfile: 'https://www.facebook.com/md.zaid.526',
  },

  languages: ['Bengali', 'Hindi', 'English', 'Urdu'],

  chambers: [
    {
      id: 'akra',
      name: 'Akra chamber',
      /** From the signboard. */
      address: 'Akra Station Road (near Hussainia Masjid), Gaptala, Maheshtala — 700140',
      /** TODO: confirm days and hours. */
      hours: TODO('days & hours'),
      mapQuery: 'Akra Station Road, Gaptala, Maheshtala 700140',
      verified: true,
    },
    {
      id: 'khidirpur',
      name: 'Khidirpur chamber',
      address: '1, Kavi Mohammad Iqbal Road, Near Baghkothi, Kolkata — 700023',
      /** TODO: confirm days and hours. */
      hours: TODO('days & hours'),
      mapQuery: '1 Kavi Mohammad Iqbal Road, Baghkothi, Kolkata 700023',
      verified: true,
    },
  ],

  /** TODO: confirm all three fees. Shown as placeholders until then. */
  fees: {
    chamber: TODO('fee'),
    online: TODO('fee'),
    followUp: TODO('fee'),
  },

  delivery: {
    rangeDays: '3–7 days',
    area: 'across India',
  },
} as const;

/** Prefilled WhatsApp booking link. */
export function whatsappLink(message?: string): string {
  const text =
    message ??
    `Hello Dr. Zaid, I would like to book a consultation.\n\nName:\nCity:\nHealth concern:`;
  return `https://wa.me/${clinic.phoneIntl}?text=${encodeURIComponent(text)}`;
}

export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** True when a value is still an unfilled placeholder, so the UI can mark it. */
export const isPlaceholder = (value: string) => value.startsWith('[') && value.endsWith(']');
