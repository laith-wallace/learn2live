'use server';

/**
 * One server action for every form on the site:
 * book, partner, interest (My Name Is Trudy-Ann) and mailing.
 *
 * Defences: schema validation (lib/forms.js), consent required,
 * honeypot field "website", in-memory rate limit (5 per IP per 15 min).
 * The rate limit does not survive multi-instance deploys: swap to
 * Upstash/Redis if the site scales beyond one instance.
 *
 * Delivery via the Resend REST API. Env vars:
 *   RESEND_API_KEY, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM
 *
 * In development, missing env vars log the submission and return
 * success so the form can be tested. In production they return a
 * SEND_FAILED error, so a visitor is never told a message arrived
 * when it did not.
 */

import { headers } from 'next/headers';
import { FORMS, validateSubmission, labelFor } from '../../lib/forms';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const record = rateLimitStore.get(ip);
  if (!record || now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { firstAttempt: now, count: 1 });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX) return false;
  record.count += 1;
  return true;
}

function buildEmail(formType, values) {
  const form = FORMS[formType];
  const lines = form.fields
    .filter((f) => values[f.name])
    .map((f) => {
      const value = f.type === 'select' ? labelFor(formType, f.name, values[f.name]) : values[f.name];
      return `${f.label}:\n${value}\n`;
    });
  lines.push('Consent: given');

  const who = values.name || values.email;
  const org = values.organisation ? ` (${values.organisation})` : '';
  return {
    subject: `[${form.subject}] ${who}${org}`,
    text: lines.join('\n'),
  };
}

async function sendEmail(formType, values) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] Email env vars missing in production. Submission not delivered.', { formType });
      return false;
    }
    console.info('[contact] Dev mode, email not sent:', { formType, ...values });
    return true;
  }

  const { subject, text } = buildEmail(formType, values);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to, reply_to: values.email, subject, text }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error('[contact] Resend error:', res.status, body);
    return false;
  }
  return true;
}

/** What the person typed, for known fields only and capped, so a failed send can refill the form. */
function echoValues(formType, formData) {
  const form = FORMS[formType];
  if (!form) return {};
  const out = {};
  for (const field of form.fields) {
    const v = formData.get(field.name);
    if (typeof v === 'string') out[field.name] = v.slice(0, field.max || 5000);
  }
  return out;
}

export async function submitForm(prevState, formData) {
  const attempt = (prevState?.attempt || 0) + 1;
  const formType = String(formData.get('formType') || '');

  try {
    if (!FORMS[formType]) {
      return { ok: false, code: 'INVALID', attempt };
    }

    // Honeypot: bots fill the hidden "website" field. Pretend success.
    if (String(formData.get('website') || '').trim()) {
      return { ok: true, attempt };
    }

    const raw = Object.fromEntries(formData.entries());
    const { errors, values } = validateSubmission(formType, raw);
    const consent = raw.consent === 'yes';

    if (Object.keys(errors).length > 0) {
      return { ok: false, code: 'VALIDATION', errors, values, consent, attempt };
    }

    const hdrs = await headers();
    const ip =
      hdrs.get('x-forwarded-for')?.split(',')[0].trim() ||
      hdrs.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return { ok: false, code: 'RATE_LIMITED', values, consent, attempt };
    }

    const delivered = await sendEmail(formType, values);
    if (!delivered) {
      return { ok: false, code: 'SEND_FAILED', values, consent, attempt };
    }

    return { ok: true, attempt };
  } catch (err) {
    // Log the detail on the server; send the client a code only.
    console.error('[contact] Unexpected error:', err);
    return {
      ok: false,
      code: 'SEND_FAILED',
      values: echoValues(formType, formData),
      consent: formData.get('consent') === 'yes',
      attempt,
    };
  }
}
