/**
 * Repeating content — conditions, steps, FAQs — in both languages.
 *
 * Separate from strings.ts because these are lists rendered by map(), not
 * one-off labels. English wording is the clinic-approved draft's.
 */

import type { T } from './strings';

export interface Condition {
  name: T;
  detail: T;
  /** Key into the illustration set in components/ConditionIcon.tsx. */
  icon: string;
}

export const conditions: Condition[] = [
  {
    icon: 'skin',
    name: { en: 'Skin diseases', bn: 'চর্মরোগ' },
    detail: {
      en: 'Eczema, psoriasis, acne, fungal issues, urticaria',
      bn: 'একজিমা, সোরিয়াসিস, ব্রণ, ছত্রাক সংক্রমণ, আমবাত',
    },
  },
  {
    icon: 'hair',
    name: { en: 'Hair fall', bn: 'চুল পড়া' },
    detail: {
      en: 'Hair thinning, dandruff, alopecia areata',
      bn: 'চুল পাতলা হওয়া, খুশকি, অ্যালোপেশিয়া',
    },
  },
  {
    icon: 'lungs',
    name: { en: 'Allergy & asthma', bn: 'অ্যালার্জি ও হাঁপানি' },
    detail: {
      en: 'Sneezing, dust allergy, recurrent cold-cough',
      bn: 'হাঁচি, ধুলোর অ্যালার্জি, বারবার সর্দি-কাশি',
    },
  },
  {
    icon: 'stomach',
    name: { en: 'Gastric issues', bn: 'পেটের সমস্যা' },
    detail: {
      en: 'Acidity, IBS, constipation, indigestion',
      bn: 'অ্যাসিডিটি, আইবিএস, কোষ্ঠকাঠিন্য, বদহজম',
    },
  },
  {
    icon: 'thyroid',
    name: { en: 'Thyroid support', bn: 'থাইরয়েড সহায়তা' },
    detail: {
      en: 'Supportive care alongside monitoring',
      bn: 'নিয়মিত পরীক্ষার পাশাপাশি সহায়ক চিকিৎসা',
    },
  },
  {
    icon: 'women',
    name: { en: "Women's health", bn: 'নারী স্বাস্থ্য' },
    detail: {
      en: 'PCOS, irregular cycles, menopause',
      bn: 'পিসিওএস, অনিয়মিত মাসিক, মেনোপজ',
    },
  },
  {
    icon: 'child',
    name: { en: 'Child health', bn: 'শিশু স্বাস্থ্য' },
    detail: {
      en: 'Immunity, tonsillitis, appetite, behaviour',
      bn: 'রোগ প্রতিরোধ ক্ষমতা, টনসিল, খিদে, আচরণ',
    },
  },
  {
    icon: 'joint',
    name: { en: 'Joint & back pain', bn: 'জয়েন্ট ও কোমরের ব্যথা' },
    detail: {
      en: 'Arthritis, cervical & lumbar complaints',
      bn: 'বাত, ঘাড় ও কোমরের সমস্যা',
    },
  },
  {
    icon: 'migraine',
    name: { en: 'Migraine', bn: 'মাইগ্রেন' },
    detail: {
      en: 'Recurrent headaches, sinusitis',
      bn: 'বারবার মাথাব্যথা, সাইনাসের সমস্যা',
    },
  },
  {
    icon: 'piles',
    name: { en: 'Piles & fissure', bn: 'অর্শ ও ফিসার' },
    detail: {
      en: 'Non-surgical supportive management',
      bn: 'অস্ত্রোপচার ছাড়া সহায়ক চিকিৎসা',
    },
  },
];

export interface Step {
  n: number;
  title: T;
  body: T;
}

export const consultSteps: Step[] = [
  {
    n: 1,
    title: { en: 'Book on WhatsApp', bn: 'হোয়াটসঅ্যাপে বুক করুন' },
    body: {
      en: 'Message your name, city and health concern. We confirm a slot and the fee.',
      bn: 'আপনার নাম, শহর ও সমস্যা লিখে পাঠান। আমরা সময় ও ফি নিশ্চিত করব।',
    },
  },
  {
    n: 2,
    title: { en: 'Pay securely', bn: 'নিরাপদে পেমেন্ট করুন' },
    body: {
      en: 'UPI or payment link. The amount is confirmed before the call.',
      bn: 'ইউপিআই বা পেমেন্ট লিঙ্ক। কলের আগেই টাকার পরিমাণ জানানো হয়।',
    },
  },
  {
    n: 3,
    title: { en: 'Consult the doctor', bn: 'চিকিৎসকের পরামর্শ নিন' },
    body: {
      en: 'Video or voice call with detailed case-taking, per telemedicine guidelines.',
      bn: 'টেলিমেডিসিন নির্দেশিকা মেনে ভিডিও বা ভয়েস কলে বিস্তারিত কেস নেওয়া হয়।',
    },
  },
  {
    n: 4,
    title: { en: 'Medicines by courier', bn: 'কুরিয়ারে ওষুধ' },
    body: {
      en: 'Dispatched with prescription and invoice. Tracking shared the same day.',
      bn: 'ব্যবস্থাপত্র ও বিল সহ পাঠানো হয়। সেদিনই ট্র্যাকিং নম্বর জানানো হয়।',
    },
  },
];

export const principles: T[] = [
  {
    en: 'Detailed first consultation with complete case history',
    bn: 'সম্পূর্ণ রোগ-ইতিহাস সহ বিস্তারিত প্রথম পরামর্শ',
  },
  {
    en: 'Individualised medicines — gentle for children and elders',
    bn: 'ব্যক্তিভিত্তিক ওষুধ — শিশু ও প্রবীণদের জন্যও কোমল',
  },
  {
    en: 'Follow-up support on WhatsApp between visits',
    bn: 'দুই সাক্ষাতের মাঝে হোয়াটসঅ্যাপে ফলো-আপ সহায়তা',
  },
  {
    en: 'Consultations in Bengali, Hindi, English and Urdu',
    bn: 'বাংলা, হিন্দি, ইংরেজি ও উর্দুতে পরামর্শ',
  },
];

export interface Faq {
  q: T;
  a: T;
  /** Shown on the consult page too, not only the landing FAQ. */
  remote?: boolean;
}

export const faqs: Faq[] = [
  {
    q: { en: 'How do I book an appointment?', bn: 'কীভাবে সময় নেব?' },
    a: {
      en: 'Send a WhatsApp message to 79797 87290, or tap any “Book on WhatsApp” button on this site. You will get a confirmed slot for a chamber or online consultation.',
      bn: '৭৯৭৯৭ ৮৭২৯০ নম্বরে হোয়াটসঅ্যাপে বার্তা পাঠান, অথবা এই সাইটের যেকোনো “হোয়াটসঅ্যাপে বুক করুন” বোতামে চাপ দিন। চেম্বার বা অনলাইন পরামর্শের জন্য নিশ্চিত সময় জানিয়ে দেওয়া হবে।',
    },
  },
  {
    remote: true,
    q: { en: 'Do you consult patients outside Kolkata?', bn: 'কলকাতার বাইরের রোগী দেখেন?' },
    a: {
      en: 'Yes. Online consultations are available across India by video or voice call, and medicines are delivered by tracked courier.',
      bn: 'হ্যাঁ। সারা ভারতে ভিডিও বা ভয়েস কলে অনলাইন পরামর্শ পাওয়া যায়, এবং ট্র্যাকিং সহ কুরিয়ারে ওষুধ পাঠানো হয়।',
    },
  },
  {
    remote: true,
    q: { en: 'How long does medicine delivery take?', bn: 'ওষুধ পৌঁছতে কত দিন লাগে?' },
    a: {
      en: 'Usually 3–7 days depending on your location. The tracking number is shared on WhatsApp on the day of dispatch.',
      bn: 'আপনার এলাকা অনুযায়ী সাধারণত ৩–৭ দিন। পাঠানোর দিনই হোয়াটসঅ্যাপে ট্র্যাকিং নম্বর জানানো হয়।',
    },
  },
  {
    q: {
      en: 'Is homeopathy safe for children and elderly people?',
      bn: 'শিশু ও বয়স্কদের জন্য হোমিওপ্যাথি কি নিরাপদ?',
    },
    a: {
      en: 'Homoeopathic medicines are generally gentle and well tolerated. Every prescription is individualised after proper case-taking.',
      bn: 'হোমিওপ্যাথিক ওষুধ সাধারণত কোমল ও সহনীয়। সঠিকভাবে কেস নেওয়ার পর প্রতিটি ব্যবস্থাপত্র আলাদাভাবে তৈরি হয়।',
    },
  },
  {
    remote: true,
    q: { en: 'Do I need to stop my current medicines?', bn: 'এখনকার ওষুধ কি বন্ধ করতে হবে?' },
    a: {
      en: 'No — never stop ongoing treatment on your own. Bring your reports and current prescriptions, and the doctor will guide you.',
      bn: 'না — চলমান চিকিৎসা কখনোই নিজে থেকে বন্ধ করবেন না। আপনার রিপোর্ট ও বর্তমান ব্যবস্থাপত্র নিয়ে আসুন, চিকিৎসক পরামর্শ দেবেন।',
    },
  },
  {
    q: { en: 'What are the consultation fees?', bn: 'পরামর্শ ফি কত?' },
    a: {
      en: 'Fees for chamber visits, online consultations and follow-ups are confirmed on WhatsApp when you book.',
      bn: 'চেম্বারে আসা, অনলাইন পরামর্শ ও ফলো-আপের ফি বুক করার সময় হোয়াটসঅ্যাপে জানিয়ে দেওয়া হয়।',
    },
  },
  {
    remote: true,
    q: {
      en: 'What should I bring for the first consultation?',
      bn: 'প্রথম পরামর্শে কী নিয়ে আসব?',
    },
    a: {
      en: 'Previous reports, prescriptions and a note of your symptoms — since when, and what makes them better or worse. First consultations take longer, as detailed history matters.',
      bn: 'আগের রিপোর্ট, ব্যবস্থাপত্র এবং আপনার উপসর্গের একটি তালিকা — কবে থেকে, কীসে বাড়ে বা কমে। প্রথম পরামর্শে বেশি সময় লাগে, কারণ বিস্তারিত ইতিহাস জরুরি।',
    },
  },
];
