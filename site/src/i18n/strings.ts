/**
 * Site copy in both languages.
 *
 * English wording comes from the static draft the clinic approved; the Bengali
 * is a translation of it. Both halves of every entry are required, so a string
 * added in one language and forgotten in the other is a type error rather than
 * an English sentence appearing mid-page for a Bengali reader.
 *
 * Bengali numerals are used in Bengali copy (৬:৩০, not 6:30) — mixing Western
 * digits into Bengali text reads as unfinished to a Bengali speaker.
 */

export type Lang = 'en' | 'bn';

/** A string in both languages. */
export interface T {
  en: string;
  bn: string;
}

export const t = <const>{
  // ── Navigation & chrome ────────────────────────────────────────────────
  navHome: { en: 'Home', bn: 'হোম' },
  navDoctor: { en: 'The doctor', bn: 'চিকিৎসক' },
  navConsult: { en: 'Online consult', bn: 'অনলাইন পরামর্শ' },
  bookWhatsapp: { en: 'Book on WhatsApp', bn: 'হোয়াটসঅ্যাপে বুক করুন' },
  messageWhatsapp: { en: 'Message on WhatsApp', bn: 'হোয়াটসঅ্যাপে বার্তা পাঠান' },
  skipToContent: { en: 'Skip to content', bn: 'মূল বিষয়বস্তুতে যান' },
  openMenu: { en: 'Open menu', bn: 'মেনু খুলুন' },
  closeMenu: { en: 'Close menu', bn: 'মেনু বন্ধ করুন' },
  langLabel: { en: 'Language', bn: 'ভাষা' },

  // ── Hero ───────────────────────────────────────────────────────────────
  heroStatus: {
    en: 'Accepting new patients — chamber & online',
    bn: 'নতুন রোগী দেখা হচ্ছে — চেম্বার ও অনলাইনে',
  },
  heroTitleA: { en: 'Safe, gentle', bn: 'নিরাপদ, কোমল' },
  heroTitleEm: { en: 'homoeopathic', bn: 'হোমিওপ্যাথিক' },
  heroTitleB: { en: 'care', bn: 'চিকিৎসা' },
  heroTitleC: { en: 'in Kolkata & across India', bn: 'কলকাতা ও সারা ভারতে' },
  heroLede: {
    en: 'Personalised homoeopathic treatment for chronic and everyday health concerns. Visit the chamber at Akra or Khidirpur — or consult online and receive medicines by courier, anywhere in India.',
    bn: 'দীর্ঘমেয়াদি ও দৈনন্দিন স্বাস্থ্য সমস্যার জন্য ব্যক্তিভিত্তিক হোমিওপ্যাথিক চিকিৎসা। আকড়া বা খিদিরপুর চেম্বারে আসুন — অথবা অনলাইনে পরামর্শ নিন এবং ভারতের যেকোনো প্রান্তে কুরিয়ারে ওষুধ পান।',
  },
  factChambers: { en: 'Chambers', bn: 'চেম্বার' },
  factChambersV: { en: 'Two, in Kolkata', bn: 'কলকাতায় দুটি' },
  factOnline: { en: 'Online', bn: 'অনলাইন' },
  factOnlineV: { en: 'All India', bn: 'সারা ভারত' },
  factMedicines: { en: 'Medicines', bn: 'ওষুধ' },
  factMedicinesV: { en: 'By tracked courier', bn: 'ট্র্যাকিং সহ কুরিয়ারে' },
  factLanguages: { en: 'Languages', bn: 'ভাষা' },

  // ── About ──────────────────────────────────────────────────────────────
  aboutEyebrow: { en: 'The practice', bn: 'আমাদের চিকিৎসা' },
  aboutTitle: {
    en: 'Treating the person, not just the diagnosis.',
    bn: 'রোগ নয়, রোগীকে দেখা হয়।',
  },
  aboutBody: {
    en: 'Dr. MD Zaid is a registered homoeopathic physician (BHMS, The West Bengal University of Health Sciences, Kolkata), practising at two chambers in Kolkata. Every patient begins with a detailed case-taking session — because individualised care is the heart of homeopathy.',
    bn: 'ডাঃ মোঃ জায়েদ একজন নিবন্ধিত হোমিওপ্যাথিক চিকিৎসক (বিএইচএমএস, পশ্চিমবঙ্গ স্বাস্থ্য বিজ্ঞান বিশ্ববিদ্যালয়, কলকাতা), কলকাতার দুটি চেম্বারে রোগী দেখেন। প্রতিটি রোগীর ক্ষেত্রে বিস্তারিত কেস নেওয়া দিয়ে শুরু হয় — কারণ ব্যক্তিভিত্তিক চিকিৎসাই হোমিওপ্যাথির মূল কথা।',
  },
  moreAboutDoctor: { en: 'More about the doctor', bn: 'চিকিৎসক সম্পর্কে আরও' },

  // ── Conditions ─────────────────────────────────────────────────────────
  treatmentsEyebrow: { en: 'Treatments', bn: 'চিকিৎসা' },
  treatmentsTitle: {
    en: 'Conditions we commonly treat',
    bn: 'যেসব রোগের চিকিৎসা করা হয়',
  },
  treatmentsLede: {
    en: 'Homoeopathic care is sought for a wide range of chronic and recurring concerns. Book a consultation to discuss your case individually.',
    bn: 'নানা ধরনের দীর্ঘমেয়াদি ও বারবার ফিরে আসা সমস্যায় হোমিওপ্যাথিক চিকিৎসা নেওয়া হয়। আপনার সমস্যা নিয়ে আলাদাভাবে আলোচনার জন্য সময় নিন।',
  },

  // ── Online consult ─────────────────────────────────────────────────────
  consultEyebrow: { en: 'Online consultation', bn: 'অনলাইন পরামর্শ' },
  consultTitle: {
    en: 'From the chamber to your doorstep',
    bn: 'চেম্বার থেকে আপনার দরজায়',
  },
  consultLede: {
    en: 'Consult from home — medicines reach your door with tracking, across India.',
    bn: 'ঘরে বসেই পরামর্শ নিন — ট্র্যাকিং সহ ওষুধ পৌঁছে যাবে সারা ভারতে আপনার দরজায়।',
  },
  readyToStart: { en: 'Ready to start?', bn: 'শুরু করতে প্রস্তুত?' },
  readyToStartBody: {
    en: 'Chamber visit or online — the first step is one message.',
    bn: 'চেম্বারে আসুন বা অনলাইনে — প্রথম ধাপ একটি বার্তা।',
  },

  // ── FAQ ────────────────────────────────────────────────────────────────
  faqEyebrow: { en: 'FAQ', bn: 'সাধারণ প্রশ্ন' },
  faqTitle: { en: 'Questions patients ask', bn: 'রোগীরা যা জিজ্ঞাসা করেন' },
  faqLede: {
    en: 'Something not covered here? Send a WhatsApp message and we will answer.',
    bn: 'এখানে উত্তর না পেলে? হোয়াটসঅ্যাপে বার্তা পাঠান, আমরা উত্তর দেব।',
  },

  // ── Contact ────────────────────────────────────────────────────────────
  contactEyebrow: { en: 'Contact', bn: 'যোগাযোগ' },
  contactTitle: { en: 'Chambers & timings', bn: 'চেম্বার ও সময়' },
  contactLede: {
    en: 'Two locations in Kolkata. Please book before visiting.',
    bn: 'কলকাতায় দুটি চেম্বার। আসার আগে সময় নিয়ে নিন।',
  },
  onlineConsultation: { en: 'Online consultation', bn: 'অনলাইন পরামর্শ' },
  allIndiaCall: { en: 'All India — video or voice call', bn: 'সারা ভারত — ভিডিও বা ভয়েস কল' },
  slotsOnWhatsapp: { en: 'Slots confirmed on WhatsApp', bn: 'সময় নিশ্চিত হয় হোয়াটসঅ্যাপে' },
  directions: { en: 'Directions', bn: 'পথনির্দেশ' },
  call: { en: 'Call', bn: 'ফোন করুন' },
  email: { en: 'Email', bn: 'ইমেইল' },

  // ── Profile page ───────────────────────────────────────────────────────
  theDoctor: { en: 'The doctor', bn: 'চিকিৎসক' },
  qualification: { en: 'Qualification', bn: 'যোগ্যতা' },
  designation: { en: 'Designation', bn: 'পদবি' },
  languagesLabel: { en: 'Languages', bn: 'ভাষা' },
  bookConsultation: { en: 'Book a consultation', bn: 'পরামর্শের সময় নিন' },
  profileTitle: { en: 'A practice built on listening', bn: 'শোনার উপর গড়া চিকিৎসা' },
  profileP1: {
    en: 'Dr. MD Zaid holds a Bachelor of Homoeopathic Medicine and Surgery from The West Bengal University of Health Sciences, Kolkata, and practises at two chambers in the city — at Akra and at Khidirpur — alongside online consultations for patients elsewhere in India.',
    bn: 'ডাঃ মোঃ জায়েদ পশ্চিমবঙ্গ স্বাস্থ্য বিজ্ঞান বিশ্ববিদ্যালয়, কলকাতা থেকে ব্যাচেলর অফ হোমিওপ্যাথিক মেডিসিন অ্যান্ড সার্জারি ডিগ্রি অর্জন করেছেন। তিনি শহরের দুটি চেম্বারে — আকড়া ও খিদিরপুরে — রোগী দেখেন, পাশাপাশি ভারতের অন্যান্য প্রান্তের রোগীদের জন্য অনলাইনে পরামর্শ দেন।',
  },
  profileP2: {
    en: 'Classical homeopathy treats the patient, not the label on the report. That is why a first consultation here is unhurried: the history, the pattern of the complaint, what makes it better or worse, sleep, appetite and temperament all shape the prescription. Two people with the same diagnosis may well need different medicines.',
    bn: 'ধ্রুপদী হোমিওপ্যাথি রিপোর্টের নাম নয়, রোগীকে চিকিৎসা করে। তাই এখানে প্রথম পরামর্শে তাড়াহুড়ো নেই: রোগের ইতিহাস, সমস্যার ধরন, কীসে বাড়ে বা কমে, ঘুম, খিদে ও স্বভাব — সবকিছু মিলিয়ে ওষুধ ঠিক হয়। একই রোগ নির্ণয় হলেও দুজনের ওষুধ আলাদা হতে পারে।',
  },
  profileP3: {
    en: 'The practice is deliberately honest about what homeopathy is: supportive, individualised care that aims to work with the body’s own balance. Ongoing treatment from another doctor is never stopped on our say-so — bring your reports and current prescriptions, and they will be taken into account.',
    bn: 'হোমিওপ্যাথি আসলে কী, সে বিষয়ে আমরা সৎ: এটি সহায়ক ও ব্যক্তিভিত্তিক চিকিৎসা, যা শরীরের নিজস্ব ভারসাম্যের সঙ্গে কাজ করতে চায়। অন্য চিকিৎসকের চলমান চিকিৎসা আমাদের কথায় কখনোই বন্ধ করবেন না — আপনার রিপোর্ট ও বর্তমান ব্যবস্থাপত্র নিয়ে আসুন, সেগুলি বিবেচনায় নেওয়া হবে।',
  },
  whereToFind: { en: 'Where to find the doctor', bn: 'চিকিৎসককে যেখানে পাবেন' },
  chambersWord: { en: 'Chambers', bn: 'চেম্বার' },

  // ── Consult page ───────────────────────────────────────────────────────
  consultH1a: { en: 'Consult from home.', bn: 'ঘরে বসে পরামর্শ।' },
  consultH1b: { en: 'Medicines reach your door.', bn: 'ওষুধ পৌঁছবে আপনার দরজায়।' },
  consultPageLede: {
    en: 'A full case-taking by video or voice call, the same as in the chamber — then medicines dispatched by tracked courier across India, usually within 3–7 days.',
    bn: 'চেম্বারের মতোই ভিডিও বা ভয়েস কলে পূর্ণ কেস নেওয়া হয় — তারপর ট্র্যাকিং সহ কুরিয়ারে সারা ভারতে ওষুধ পাঠানো হয়, সাধারণত ৩–৭ দিনের মধ্যে।',
  },
  startOnWhatsapp: { en: 'Start on WhatsApp', bn: 'হোয়াটসঅ্যাপে শুরু করুন' },
  howItWorks: { en: 'How it works', bn: 'যেভাবে কাজ হয়' },
  fourSteps: { en: 'Four steps, start to doorstep', bn: 'চারটি ধাপ, শুরু থেকে দরজা পর্যন্ত' },
  feesNote: {
    en: 'Consultation fees are confirmed on WhatsApp when you book. Courier charges, where they apply, are told to you before dispatch.',
    bn: 'বুক করার সময় হোয়াটসঅ্যাপে পরামর্শ ফি জানিয়ে দেওয়া হয়। কুরিয়ার খরচ প্রযোজ্য হলে পাঠানোর আগেই জানানো হবে।',
  },
  suitableFor: { en: 'Suitable for', bn: 'যাদের জন্য উপযুক্ত' },
  whatCanCover: {
    en: 'What an online consultation can cover',
    bn: 'অনলাইন পরামর্শে যা সম্ভব',
  },
  whatCanCoverLede: {
    en: 'Chronic and recurring complaints suit remote case-taking well. Anything needing physical examination or urgent care should be seen in person.',
    bn: 'দীর্ঘমেয়াদি ও বারবার ফিরে আসা সমস্যায় দূর থেকে কেস নেওয়া ভালো কাজ করে। শারীরিক পরীক্ষা বা জরুরি চিকিৎসা দরকার হলে সরাসরি দেখাতে হবে।',
  },
  emergencyTitle: {
    en: 'When not to wait for an online slot.',
    bn: 'যখন অনলাইন সময়ের জন্য অপেক্ষা করবেন না।',
  },
  emergencyBody: {
    en: 'Chest pain, breathlessness, bleeding, a high fever that will not come down, sudden weakness or any injury needs emergency care at the nearest hospital — not an online consultation.',
    bn: 'বুকে ব্যথা, শ্বাসকষ্ট, রক্তপাত, না কমা তীব্র জ্বর, হঠাৎ দুর্বলতা বা যেকোনো আঘাতে নিকটতম হাসপাতালে জরুরি চিকিৎসা নিন — অনলাইন পরামর্শ নয়।',
  },
  beforeYouBook: { en: 'Before you book', bn: 'বুক করার আগে' },
  commonQuestions: { en: 'Common questions', bn: 'সাধারণ প্রশ্ন' },
  sendOneMessage: { en: 'Send one message to begin.', bn: 'শুরু করতে একটি বার্তা পাঠান।' },
  sendOneMessageBody: {
    en: 'Your name, your city, and what is troubling you. We take it from there.',
    bn: 'আপনার নাম, শহর এবং কী সমস্যা হচ্ছে। বাকিটা আমরা দেখছি।',
  },
  messageNumber: { en: 'Message', bn: 'বার্তা পাঠান' },

  // ── Footer ─────────────────────────────────────────────────────────────
  visit: { en: 'Visit', bn: 'দেখুন' },
  reachUs: { en: 'Reach us', bn: 'যোগাযোগ করুন' },
  disclaimerLabel: { en: 'Disclaimer:', bn: 'দাবিত্যাগ:' },
  disclaimer: {
    en: 'Content on this website is for general information and education only, and is not a substitute for professional medical advice, diagnosis or treatment. Individual results vary; no treatment outcome is guaranteed. Please consult a registered practitioner for your specific condition. In an emergency, contact the nearest hospital immediately.',
    bn: 'এই ওয়েবসাইটের তথ্য কেবল সাধারণ জ্ঞান ও শিক্ষার জন্য, এটি পেশাদার চিকিৎসা পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প নয়। ফল ব্যক্তিভেদে আলাদা হয়; কোনো চিকিৎসার নির্দিষ্ট ফলাফলের নিশ্চয়তা দেওয়া হয় না। আপনার নির্দিষ্ট সমস্যার জন্য নিবন্ধিত চিকিৎসকের পরামর্শ নিন। জরুরি অবস্থায় অবিলম্বে নিকটতম হাসপাতালে যোগাযোগ করুন।',
  },
} satisfies Record<string, T>;

export type Key = keyof typeof t;
