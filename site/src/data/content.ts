/**
 * Site copy.
 *
 * The wording here comes from the static draft the clinic approved
 * (`dr_zaids_homeo_care (4).html`) — the content was signed off, the visual
 * design of that draft was not. Keep edits here to wording; layout lives in the
 * components.
 */

export interface Condition {
  name: string;
  detail: string;
  /** Key into the illustration set in components/ConditionIcon.tsx. */
  icon: string;
}

export const conditions: Condition[] = [
  { name: 'Skin diseases', detail: 'Eczema, psoriasis, acne, fungal issues, urticaria', icon: 'skin' },
  { name: 'Hair fall', detail: 'Hair thinning, dandruff, alopecia areata', icon: 'hair' },
  { name: 'Allergy & asthma', detail: 'Sneezing, dust allergy, recurrent cold-cough', icon: 'lungs' },
  { name: 'Gastric issues', detail: 'Acidity, IBS, constipation, indigestion', icon: 'stomach' },
  { name: 'Thyroid support', detail: 'Supportive care alongside monitoring', icon: 'thyroid' },
  { name: "Women's health", detail: 'PCOS, irregular cycles, menopause', icon: 'women' },
  { name: 'Child health', detail: 'Immunity, tonsillitis, appetite, behaviour', icon: 'child' },
  { name: 'Joint & back pain', detail: 'Arthritis, cervical & lumbar complaints', icon: 'joint' },
  { name: 'Migraine', detail: 'Recurrent headaches, sinusitis', icon: 'migraine' },
  { name: 'Piles & fissure', detail: 'Non-surgical supportive management', icon: 'piles' },
];

export interface Step {
  n: number;
  title: string;
  body: string;
}

export const consultSteps: Step[] = [
  {
    n: 1,
    title: 'Book on WhatsApp',
    body: 'Message your name, city and health concern. We confirm a slot and the fee.',
  },
  {
    n: 2,
    title: 'Pay securely',
    body: 'UPI or payment link. The amount is confirmed before the call.',
  },
  {
    n: 3,
    title: 'Consult the doctor',
    body: 'Video or voice call with detailed case-taking, per telemedicine guidelines.',
  },
  {
    n: 4,
    title: 'Medicines by courier',
    body: 'Dispatched with prescription and invoice. Tracking shared the same day.',
  },
];

export const principles: string[] = [
  'Detailed first consultation with complete case history',
  'Individualised medicines — gentle for children and elders',
  'Follow-up support on WhatsApp between visits',
  'Consultations in Bengali, Hindi, English and Urdu',
];

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: 'How do I book an appointment?',
    a: 'Send a WhatsApp message to 79797 87290, or tap any “Book on WhatsApp” button on this site. You will get a confirmed slot for a chamber or online consultation.',
  },
  {
    q: 'Do you consult patients outside Kolkata?',
    a: 'Yes. Online consultations are available across India by video or voice call, and medicines are delivered by tracked courier.',
  },
  {
    q: 'How long does medicine delivery take?',
    a: 'Usually 3–7 days depending on your location. The tracking number is shared on WhatsApp on the day of dispatch.',
  },
  {
    q: 'Is homeopathy safe for children and elderly people?',
    a: 'Homoeopathic medicines are generally gentle and well tolerated. Every prescription is individualised after proper case-taking.',
  },
  {
    q: 'Do I need to stop my current medicines?',
    a: 'No — never stop ongoing treatment on your own. Bring your reports and current prescriptions, and the doctor will guide you.',
  },
  {
    q: 'What are the consultation fees?',
    a: 'Fees for chamber visits, online consultations and follow-ups are confirmed on WhatsApp when you book.',
  },
  {
    q: 'What should I bring for the first consultation?',
    a: 'Previous reports, prescriptions and a note of your symptoms — since when, and what makes them better or worse. First consultations take longer, as detailed history matters.',
  },
];

export const disclaimer =
  'Content on this website is for general information and education only, and is not a substitute for professional medical advice, diagnosis or treatment. Individual results vary; no treatment outcome is guaranteed. Please consult a registered practitioner for your specific condition. In an emergency, contact the nearest hospital immediately.';
