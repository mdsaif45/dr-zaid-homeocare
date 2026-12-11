/**
 * Every clinic fact the site renders lives here.
 *
 * Values are taken from the physical clinic signboard and from the practice's
 * Google Business listings. Nothing here is guessed: a fact we do not have is
 * left out of the site rather than invented, which on a medical site matters
 * more than a complete-looking page.
 */

export const clinic = {
  name: "Dr. ZAID'S HOMEO CARE",
  nameBengali: 'ডাঃ জায়েদ হোমিও কেয়ার',
  tagline: 'Health for All',
  taglineBengali: 'স্বাস্থ্য সবার জন্য',

  doctor: {
    name: 'Dr. MD Zaid',
    nameBengali: 'ডাঃ মোঃ জায়েদ',
    qualification: 'B.H.M.S (WBUHS, Kolkata)',
    title: 'Homoeopathic Physician',
    titleBengali: 'হোমিওপ্যাথিক চিকিৎসক',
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
  languagesBengali: ['বাংলা', 'হিন্দি', 'ইংরেজি', 'উর্দু'],

  chambers: [
    {
      id: 'akra',
      name: 'Akra chamber',
      nameBengali: 'আকড়া চেম্বার',
      /** Street line from the signboard — more use for finding the door than
          the Google listing's locality-only address. */
      address: 'Akra Station Road (near Hussainia Masjid), Gaptala, Maheshtala — 700140',
      addressBengali: 'আকড়া স্টেশন রোড (হুসাইনিয়া মসজিদের কাছে), গাপতলা, মহেশতলা — ৭০০১৪০',
      /** From the practice's Google Business listing. */
      days: 'Monday – Saturday',
      daysBengali: 'সোমবার – শনিবার',
      time: '6:30 – 9:30 PM',
      timeBengali: 'সন্ধ্যা ৬:৩০ – রাত ৯:৩০',
      mapQuery: "Dr. Zaid's Homeo Care, Akra, Santoshpur, Maheshtala, West Bengal 700140",
    },
    {
      id: 'khidirpur',
      name: 'Khidirpur chamber',
      nameBengali: 'খিদিরপুর চেম্বার',
      address: '1, Kavi Mohammad Iqbal Road, Babu Bazar, Kidderpore, Kolkata — 700023',
      addressBengali: '১, কবি মোহাম্মদ ইকবাল রোড, বাবু বাজার, খিদিরপুর, কলকাতা — ৭০০০২৩',
      days: 'Tuesday, Thursday, Saturday',
      daysBengali: 'মঙ্গল, বৃহস্পতি, শনিবার',
      time: '6:30 – 9:30 PM',
      timeBengali: 'সন্ধ্যা ৬:৩০ – রাত ৯:৩০',
      mapQuery:
        "Dr. Zaid's Homeo Care Khidirpur Branch, 1 Kavi Mohammad Iqbal Rd, Babu Bazar, Kidderpore, Kolkata 700023",
    },
  ],

  delivery: {
    rangeDays: '3–7 days',
    rangeDaysBengali: '৩–৭ দিন',
    area: 'across India',
  },
} as const;

export type Chamber = (typeof clinic.chambers)[number];

/** Prefilled WhatsApp booking link. */
export function whatsappLink(message?: string): string {
  const text =
    message ??
    `Hello Dr. Zaid, I would like to book a consultation.\n\nName:\nCity:\nHealth concern:`;
  return `https://wa.me/${clinic.phoneIntl}?text=${encodeURIComponent(text)}`;
}

export const mapsLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
