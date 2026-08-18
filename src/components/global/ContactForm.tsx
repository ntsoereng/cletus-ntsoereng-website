"use client";

import { ValidationError, useForm } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mnqlykrw");

  if (state.succeeded) {
    return (
      <div role="status" className="border border-slate-200 p-6 dark:border-white/10">
        <p className="font-semibold text-ink dark:text-white">Message sent.</p>
        <p className="mt-2 text-sm leading-6">
          Thank you. I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6" aria-label="Contact form">
      <div>
        <label htmlFor="name" className="form-label">Your name</label>
        <input
          type="text"
          name="name"
          id="name"
          autoComplete="name"
          required
          className="form-field"
        />
      </div>
      <div>
        <label htmlFor="email" className="form-label">Email address</label>
        <input
          type="email"
          name="email"
          id="email"
          autoComplete="email"
          required
          className="form-field"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>
      <div>
        <label htmlFor="message" className="form-label">Message</label>
        <textarea
          required
          rows={5}
          name="message"
          id="message"
          className="form-field resize-y"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} />
      </div>
      <button
        disabled={state.submitting}
        type="submit"
        className="button-primary justify-center disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
