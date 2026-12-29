"use client";

import { ValidationError, useForm } from "@formspree/react";
import { FiArrowUpRight } from "react-icons/fi";

export default function ContactForm() {
  const [state, handleSubmit, reset] = useForm("mnqlykrw");

  if (state.succeeded) {
    return (
      <div role="status">
        <h2>
          Message sent<span className="dot">.</span>
        </h2>
        <p className="lead">Thank you. I’ll get back to you soon.</p>
        <button type="button" className="text-link" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6"
      aria-label="Contact form"
      aria-busy={state.submitting}
    >
      <div>
        <label htmlFor="name" className="form-label">
          Your name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          autoComplete="name"
          required
          className="form-field"
        />
        <ValidationError
          className="form-error"
          prefix="Name"
          field="name"
          errors={state.errors}
        />
      </div>
      <div>
        <label htmlFor="email" className="form-label">
          Email address
        </label>
        <input
          type="email"
          name="email"
          id="email"
          autoComplete="email"
          required
          className="form-field"
        />
        <ValidationError
          className="form-error"
          prefix="Email"
          field="email"
          errors={state.errors}
        />
      </div>
      <div>
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea
          required
          rows={6}
          name="message"
          id="message"
          className="form-field resize-y"
        />
        <ValidationError
          className="form-error"
          prefix="Message"
          field="message"
          errors={state.errors}
        />
      </div>
      {state.errors && (
        <p role="alert" className="form-error">
          Your message couldn’t be sent. Please check the fields and try again, or email me
          directly.
        </p>
      )}
      <button
        disabled={state.submitting}
        type="submit"
        className="button button-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state.submitting ? "Sending…" : "Send message"} <FiArrowUpRight aria-hidden />
      </button>
    </form>
  );
}
