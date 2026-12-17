"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";
import s from "./Contact.module.css";

const initial: ContactState = { ok: false, message: "" };

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false },
] as const;

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.ok) {
    return (
      <div className={s.done} role="status">
        <h2>Message sent</h2>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className={s.form} noValidate>
      {FIELDS.map((f) => {
        const err = state.errors?.[f.name];
        return (
          <div key={f.name} className={s.field}>
            <label htmlFor={`c-${f.name}`}>
              {f.label}
              {!f.required && <span className={s.opt}> (optional)</span>}
            </label>
            <input
              id={`c-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              required={f.required}
              defaultValue={state.values?.[f.name]}
              aria-invalid={err ? true : undefined}
              aria-describedby={err ? `c-${f.name}-err` : undefined}
            />
            {err && (
              <p id={`c-${f.name}-err`} className={s.err}>
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div className={s.field}>
        <label htmlFor="c-message">Message</label>
        <textarea
          id="c-message"
          name="message"
          rows={6}
          required
          defaultValue={state.values?.message}
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? "c-message-err" : undefined}
        />
        {state.errors?.message && (
          <p id="c-message-err" className={s.err}>
            {state.errors.message}
          </p>
        )}
      </div>

      {/* honeypot: hidden from people and screen readers */}
      <div className={s.hp} aria-hidden="true">
        <label htmlFor="c-website">Leave this empty</label>
        <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && !state.ok && (
        <p className={s.err} role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn u-btn" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
