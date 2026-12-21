/**
 * Form definitions shared by the server action (validation) and the
 * client form (rendering). One schema per form so the two never drift.
 *
 * Field shape:
 *   name, label, type ('text' | 'email' | 'tel' | 'number' | 'textarea' | 'select'),
 *   required, max (characters), options ([{ value, label }]), autoComplete, hint
 */

export const CONSENT_ENQUIRY =
  'I agree to Learn 2 Live Legacy storing these details to respond to my enquiry.';
export const CONSENT_MAILING =
  'I agree to Learn 2 Live Legacy sending me occasional emails. I can unsubscribe at any time.';

const opt = (pairs) => pairs.map(([value, label]) => ({ value, label }));

export const ENQUIRY_OPTIONS = opt([
  ['the-encounter', 'The Encounter (public speaking)'],
  ['the-programme', 'The Programme'],
  ['the-full-framework', 'The Full Framework'],
  ['our-son', 'Our Son performance only'],
  ['steps-coaching', 'STEPS Coaching (register interest)'],
  ['spoken-word-showcase', 'Spoken word showcase'],
  ['write-and-perform', 'Write and perform'],
  ['guest-session', 'Guest lived-experience session'],
  ['training', 'Training'],
  ['speaking', 'Speaking'],
  ['not-sure', 'Not sure yet'],
]);

const SETTING_OPTIONS = opt([
  ['secondary-school', 'Secondary school'],
  ['alternative-provision', 'Alternative provision or PRU'],
  ['primary-school', 'Primary school'],
  ['local-authority', 'Local authority or VRU'],
  ['youth-community', 'Youth or community group'],
  ['church-faith', 'Church or faith group'],
  ['conference-event', 'Conference or event'],
  ['other', 'Other'],
]);

const FUNDING_OPTIONS = opt([
  ['school-budget', 'School budget'],
  ['local-authority', 'Local authority'],
  ['grant-trust', 'Grant or trust funding'],
  ['not-sure', 'Not sure yet'],
]);

const PARTNER_INTEREST_OPTIONS = opt([
  ['visit', 'Visiting a session'],
  ['presentation', 'A presentation to my team'],
  ['pilot', 'A pilot'],
  ['borough-cluster', 'A borough or cluster partnership'],
  ['fund-programme', 'Funding a specific programme'],
  ['other', 'Something else'],
]);

const BUDGET_OPTIONS = opt([
  ['under-5k', 'Under £5,000'],
  ['5k-10k', '£5,000 to £10,000'],
  ['10k-30k', '£10,000 to £30,000'],
  ['30k-100k', '£30,000 to £100,000'],
  ['over-100k', 'Over £100,000'],
  ['not-sure', 'Not sure yet'],
]);

const TRUDY_ANN_OPTIONS = opt([
  ['reading', 'Hosting a reading'],
  ['first-tour', 'Booking the first tour'],
  ['development', 'Supporting development'],
  ['updates', 'Keeping updated'],
]);

const NAME = { name: 'name', label: 'Your name', type: 'text', required: true, max: 120, autoComplete: 'name' };
const ROLE = { name: 'role', label: 'Role', type: 'text', required: true, max: 120, autoComplete: 'organization-title' };
const ORG = { name: 'organisation', label: 'Organisation', type: 'text', required: true, max: 200, autoComplete: 'organization' };
const EMAIL = { name: 'email', label: 'Email', type: 'email', required: true, max: 320, autoComplete: 'email' };
const PHONE = { name: 'phone', label: 'Phone', type: 'tel', required: false, max: 40, autoComplete: 'tel' };

export const FORMS = {
  book: {
    subject: 'Booking enquiry',
    consent: CONSENT_ENQUIRY,
    fields: [
      NAME,
      ROLE,
      ORG,
      EMAIL,
      PHONE,
      { name: 'enquiry', label: "I'm enquiring about", type: 'select', required: true, options: ENQUIRY_OPTIONS },
      { name: 'setting', label: 'Type of setting', type: 'select', required: true, options: SETTING_OPTIONS },
      { name: 'ages', label: 'Year groups or ages', type: 'text', required: false, max: 200 },
      { name: 'groupSize', label: 'Approximate group or audience size (e.g. 30)', type: 'number', required: false, max: 6 },
      { name: 'dates', label: 'Preferred term or dates', type: 'text', required: false, max: 200 },
      { name: 'location', label: 'Location (town or postcode)', type: 'text', required: true, max: 200, autoComplete: 'postal-code' },
      {
        name: 'notes',
        label: 'Tell us about your event or group, including any SEND or safeguarding considerations',
        type: 'textarea',
        required: false,
        max: 5000,
      },
      { name: 'funding', label: 'How will this be funded?', type: 'select', required: false, options: FUNDING_OPTIONS },
      { name: 'heardAbout', label: 'How did you hear about us?', type: 'text', required: false, max: 300 },
    ],
  },

  partner: {
    subject: 'Partnership enquiry',
    consent: CONSENT_ENQUIRY,
    fields: [
      NAME,
      ROLE,
      ORG,
      EMAIL,
      PHONE,
      { name: 'interest', label: "I'm interested in", type: 'select', required: true, options: PARTNER_INTEREST_OPTIONS },
      { name: 'area', label: 'Area or borough', type: 'text', required: true, max: 200 },
      { name: 'timeline', label: 'Timeline', type: 'text', required: false, max: 200 },
      { name: 'budget', label: 'Budget range', type: 'select', required: false, options: BUDGET_OPTIONS },
      { name: 'message', label: 'Tell us more', ask: 'a few lines about what you are working towards', type: 'textarea', required: true, max: 5000 },
    ],
  },

  interest: {
    subject: 'My Name Is Trudy-Ann: register interest',
    consent: CONSENT_ENQUIRY,
    fields: [
      NAME,
      { ...ORG, required: false },
      EMAIL,
      { name: 'interest', label: "I'm interested in", type: 'select', required: true, options: TRUDY_ANN_OPTIONS },
    ],
  },

  mailing: {
    subject: 'Mailing list sign-up',
    consent: CONSENT_MAILING,
    fields: [{ ...EMAIL, label: 'Email address' }],
  },
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requiredMessage(field) {
  if (field.type === 'select') return `Choose an option for "${field.label}".`;
  if (field.ask) return `Enter ${field.ask}.`;
  const label = field.label.toLowerCase();
  return label.startsWith('your ') ? `Enter ${label}.` : `Enter your ${label}.`;
}

/**
 * Validate a submission against its schema.
 * Returns { errors, values } where values only holds known fields,
 * trimmed and capped. Pure: safe to run on server or client.
 */
export function validateSubmission(formType, raw) {
  const form = FORMS[formType];
  const errors = {};
  const values = {};
  if (!form) return { errors: { form: 'Unknown form.' }, values };

  for (const field of form.fields) {
    const value = String(raw[field.name] ?? '').trim();
    values[field.name] = value.slice(0, field.max || 200);

    if (!value) {
      if (field.required) errors[field.name] = requiredMessage(field);
      continue;
    }

    if (field.max && value.length > field.max) {
      errors[field.name] = `Keep this under ${field.max} characters.`;
    } else if (field.type === 'email' && !EMAIL_REGEX.test(value)) {
      errors[field.name] = 'Enter an email address in the format name@example.com.';
    } else if (field.type === 'number' && !/^\d{1,6}$/.test(value)) {
      errors[field.name] = 'Enter a whole number, for example 30.';
    } else if (field.type === 'select' && !field.options.some((o) => o.value === value)) {
      errors[field.name] = 'Choose one of the options.';
    }
  }

  if (raw.consent !== 'yes') {
    errors.consent = 'Tick the box to agree, so we can store your details and reply.';
  }

  return { errors, values };
}

/** Human label for a stored select value. */
export function labelFor(formType, fieldName, value) {
  const field = FORMS[formType]?.fields.find((f) => f.name === fieldName);
  return field?.options?.find((o) => o.value === value)?.label || value;
}
