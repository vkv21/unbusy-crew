export const PHONE_DISPLAY = '+91 96000 70978'
export const EMAIL = 'paulrajasingha@gmail.com'
export const WA_URL = 'https://wa.me/919600070978'

export interface PainGroup { name: string; items: string[] }
export interface Pain { title: string; sub: string; lead: string; groups: PainGroup[] }

export const pains: Pain[] = [
  {
    title: "I don't know where to start.",
    sub: 'Which company type? Which registrations? In what order?',
    lead: 'Get set up properly from day one. We choose the right structure with you and handle every registration and licence.',
    groups: [{ name: 'Company registration & setup', items: ['Private Limited Company incorporation', 'LLP registration', 'Partnership firm registration', 'Sole proprietorship setup', 'GST registration', 'PAN and TAN application', 'Udyam (MSME) registration', 'Trade licence', 'Professional tax registration', 'Current account opening support'] }],
  },
  {
    title: 'Everything lives in my head.',
    sub: 'Processes, follow-ups and numbers that only you know.',
    lead: 'Turn what you do into systems the whole team can run, so the business no longer depends on you remembering everything.',
    groups: [{ name: 'Business process standardisation', items: ['Standard operating procedures (SOPs) built for your needs', 'Shared online trackers and dashboards', 'Automation of repetitive tasks', 'Monthly revenue and expense reports', 'Cost review: where to save and cheaper alternatives'] }],
  },
  {
    title: 'Clients pay late, and I hate chasing.',
    sub: "Invoices go out, money doesn't come in.",
    lead: 'We raise the invoice, make it easy to pay and follow up politely until the money lands. Clear contracts keep terms from becoming disputes.',
    groups: [
      { name: 'Invoicing & payment collection', items: ['GST-compliant invoice creation', 'Payment links, QR codes and payment gateway setup', 'Payment tracking', 'Payment reminders and follow-ups on dues', 'Outstanding payments reports'] },
      { name: 'Service contracts', items: ['Client service agreements', 'Vendor agreements', 'Freelancer and consultant agreements', 'Non-disclosure agreements (NDAs)', 'Scope of work and quotation templates'] },
    ],
  },
  {
    title: 'I keep missing deadlines.',
    sub: 'GST, TDS, filings and chasing your auditor.',
    lead: 'A compliance calendar, payments made on time and one person coordinating with your auditor or CA, so nothing slips.',
    groups: [{ name: 'Monthly compliance & tax', items: ['GST payments and return filing support', 'TDS payments', 'Professional tax payments', 'Compliance calendar and due-date reminders', 'Bookkeeping and bank statement reconciliation', 'Coordination with your auditor or CA', 'Annual ROC filing coordination'] }],
  },
]

export const services = [
  { title: 'Company registration & setup', body: 'Pvt Ltd, LLP, partnership or proprietorship, plus GST, PAN and TAN, Udyam (MSME) and trade licences.' },
  { title: 'Monthly compliance & tax', body: 'GST and TDS payments on time, a compliance calendar, bookkeeping and smooth coordination with your auditor or CA.' },
  { title: 'Service contracts', body: 'Clear client, vendor and freelancer agreements covering scope, timelines and payment terms, so everyone knows what to expect.' },
  { title: 'Invoicing & collections', body: 'GST invoices, payment links and QR codes, with polite reminders and follow-ups until every payment comes in.' },
  { title: 'Business process standardisation', body: 'SOPs built for your needs, shared trackers and dashboards, automation of repetitive tasks, and a cost review to find where you can save.' },
]

export const stats = [
  { value: '3×', label: "growth for a business PitCrew's founder helped. [Short case study link]" },
  { value: '[N]', label: 'businesses supported' },
  { value: '[N]', label: 'invoices chased and filings handled' },
]

export const steps = [
  { title: "Tell us where you're stuck", body: 'A free call or a WhatsApp message. No forms, no jargon.' },
  { title: 'Get a clear plan', body: 'What needs doing, by when, and who on the crew is handling it.' },
  { title: 'We keep you in the race', body: 'Filings, reminders and follow-ups run in the background while you focus on customers.' },
]
