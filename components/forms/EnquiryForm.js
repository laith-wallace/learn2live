'use client';

import { useActionState, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { submitForm } from '../../app/actions/contact';
import { FORMS } from '../../lib/forms';
import { SITE } from '../../lib/site';
import Tbc from '../ui/Tbc';
import styles from './Form.module.css';

const INITIAL = { ok: null, attempt: 0 };

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`btn-primary ${styles.submit}`} aria-busy={pending} disabled={pending}>
      {pending ? 'Sending…' : label}
    </button>
  );
}

function ContactFallback() {
  if (SITE.email) {
    return (
      <>
        email us at{' '}
        <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </>
    );
  }
  return (
    <>
      email us at <Tbc>Email</Tbc>
    </>
  );
}

/**
 * Renders any form defined in lib/forms.js.
 *
 * States: idle, sending (button busy), validation errors (summary with
 * links + inline messages, focus moves to the summary), send failure
 * (alert with an email fallback), rate limited, and success (focus
 * moves to the confirmation heading).
 *
 * Props:
 *   formType      key in FORMS
 *   id            prefix for field ids (unique per page)
 *   submitLabel   button text
 *   success       { title, body } shown after a successful send
 *   presetFromQuery  field name to prefill from ?<field>=<value> in the URL
 *   compact       single-row layout (mailing list)
 */
const subscribeToNothing = () => () => {};
const readSearch = () => window.location.search;
const readNoSearch = () => '';

export default function EnquiryForm({
  formType,
  id,
  submitLabel = 'Send',
  success,
  presetFromQuery,
  compact = false,
  intro,
}) {
  const form = FORMS[formType];
  const [state, formAction] = useActionState(submitForm, INITIAL);
  const summaryRef = useRef(null);
  const successRef = useRef(null);

  // Prefill a select from the query string, e.g. /book?enquiry=steps-coaching.
  // The server snapshot is empty, so the first client render matches the HTML;
  // the form then remounts (see its key) with the preset filled in.
  const search = useSyncExternalStore(subscribeToNothing, readSearch, readNoSearch);
  const preset = useMemo(() => {
    if (!presetFromQuery || !search) return {};
    const value = new URLSearchParams(search).get(presetFromQuery);
    const field = form.fields.find((f) => f.name === presetFromQuery);
    return value && field?.options?.some((o) => o.value === value) ? { [presetFromQuery]: value } : {};
  }, [search, presetFromQuery, form.fields]);

  useEffect(() => {
    if (state.ok === true) successRef.current?.focus();
    else if (state.ok === false) summaryRef.current?.focus();
  }, [state]);

  if (state.ok === true) {
    return (
      <div className={styles.success} role="status">
        <h3 ref={successRef} tabIndex={-1} className={`display-sm ${styles.successTitle}`}>
          {success?.title || 'Thank you. Your message has reached us.'}
        </h3>
        {success?.body ? <div className={styles.successBody}>{success.body}</div> : null}
      </div>
    );
  }

  const errors = state.code === 'VALIDATION' ? state.errors || {} : {};
  const values = { ...preset, ...(state.values || {}) };
  const errorList = Object.entries(errors);
  const fid = (name) => `${id}-${name}`;

  return (
    <form
      key={`${state.attempt}-${JSON.stringify(preset)}`}
      action={formAction}
      className={`${styles.form} ${compact ? styles.compact : ''}`}
      noValidate
      aria-describedby={intro ? `${id}-intro` : undefined}
    >
      <input type="hidden" name="formType" value={formType} />

      {/* Honeypot. Off-screen, not display:none, so bots still fill it. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={fid('website')}>Leave this field blank</label>
        <input id={fid('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {intro ? <p id={`${id}-intro`} className={styles.intro}>{intro}</p> : null}

      {state.ok === false ? (
        <div ref={summaryRef} tabIndex={-1} className={styles.alert} role="alert">
          {state.code === 'VALIDATION' ? (
            <>
              <p className={styles.alertTitle}>
                {errorList.length === 1 ? 'There is 1 thing to fix' : `There are ${errorList.length} things to fix`}
              </p>
              <ul className={styles.alertList}>
                {errorList.map(([name, message]) => (
                  <li key={name}>
                    <a href={`#${fid(name)}`} className="inline-link">{message}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : state.code === 'RATE_LIMITED' ? (
            <p>
              We have had several messages from your connection in the last 15 minutes. Please wait a few
              minutes and try again, or <ContactFallback />.
            </p>
          ) : (
            <p>
              Your message did not send. Nothing went wrong on your side, and what you typed is still below.
              Please try again, or <ContactFallback />.
            </p>
          )}
        </div>
      ) : null}

      <div className={styles.grid}>
        {form.fields.map((field) => {
          const error = errors[field.name];
          const hintId = field.hint ? `${fid(field.name)}-hint` : '';
          const errorId = error ? `${fid(field.name)}-error` : '';
          const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
          const common = {
            id: fid(field.name),
            name: field.name,
            required: field.required,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': describedBy,
            defaultValue: values[field.name] ?? '',
            className: `${styles.input} ${error ? styles.inputError : ''}`,
          };
          const wide = field.type === 'textarea' || compact || field.label.length > 34;

          return (
            <div key={field.name} className={`${styles.field} ${wide ? styles.wide : ''}`}>
              <label htmlFor={common.id} className={compact ? 'sr-only' : styles.label}>
                {field.label}
                {!field.required ? <span className={styles.optional}> (optional)</span> : null}
              </label>
              {field.hint ? <p id={hintId} className={styles.hint}>{field.hint}</p> : null}
              {error ? <p id={errorId} className={styles.error}>{error}</p> : null}
              {field.type === 'textarea' ? (
                <textarea {...common} rows={5} maxLength={field.max} />
              ) : field.type === 'select' ? (
                <select {...common}>
                  <option value="">Choose an option</option>
                  {field.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...common}
                  type={field.type === 'number' ? 'text' : field.type}
                  inputMode={field.type === 'number' ? 'numeric' : undefined}
                  autoComplete={field.autoComplete}
                  maxLength={field.max}
                  placeholder={compact ? 'you@example.com' : undefined}
                />
              )}
            </div>
          );
        })}

        <div className={`${styles.field} ${styles.wide}`}>
          {errors.consent ? <p id={`${fid('consent')}-error`} className={styles.error}>{errors.consent}</p> : null}
          <div className={styles.consent}>
            <input
              id={fid('consent')}
              name="consent"
              type="checkbox"
              value="yes"
              required
              defaultChecked={Boolean(state.consent)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${fid('consent')}-error` : undefined}
              className={styles.checkbox}
            />
            <label htmlFor={fid('consent')}>
              {form.consent}{' '}
              <Link href="/privacy" className="inline-link">Read our privacy notice</Link>.
            </label>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <SubmitButton label={submitLabel} />
        {!compact ? (
          <p className={styles.small}>All fields are required unless marked optional.</p>
        ) : null}
      </div>
    </form>
  );
}
