"use client";

import { FormEvent, useState } from "react";
import {
  timelines,
  validateInquiry,
  type FieldErrors,
  type InquiryInput,
} from "@/lib/inquiry-schema";
import { site } from "@/lib/site";

const emptyForm: InquiryInput = {
  businessName: "",
  ownerName: "",
  email: "",
  phone: "",
  currentWebsite: "",
  needs: "",
  timeline: "",
  company: "",
};

export function InquiryForm() {
  const [form, setForm] = useState<InquiryInput>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function update<K extends keyof InquiryInput>(
    key: K,
    value: InquiryInput[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const clientErrors = validateInquiry(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: FieldErrors;
        ownerName?: string;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Please check the form and try again.");
        return;
      }

      setSubmittedName(data.ownerName || form.ownerName);
      setStatus("success");
      setForm(emptyForm);
    } catch {
      setStatus("error");
      setMessage(
        "The form could not be sent. Email Doubrajeibor6@gmail.com or call (647) 248-9281.",
      );
    }
  }

  if (status === "success") {
    return (
      <div>
        <p className="section-kicker">Request received</p>
        <h3 className="mt-2 font-serif text-3xl text-navy">
          Thanks, {submittedName}. Your note is in.
        </h3>
        <p className="mt-3 max-w-xl text-slate leading-7">
          Doubra will follow up within one business day to book a free 10-minute
          site review or send a quote. If you would rather talk now, call{" "}
          <a className="font-semibold text-navy underline" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="grid gap-4" noValidate onSubmit={onSubmit}>
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          Business name
          <input
            className={`field ${errors.businessName ? "field-error" : ""}`}
            type="text"
            autoComplete="organization"
            required
            value={form.businessName}
            onChange={(event) => update("businessName", event.target.value)}
          />
          {errors.businessName ? (
            <span className="text-sm font-normal text-red-700">
              {errors.businessName}
            </span>
          ) : null}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          Owner name
          <input
            className={`field ${errors.ownerName ? "field-error" : ""}`}
            type="text"
            autoComplete="name"
            required
            value={form.ownerName}
            onChange={(event) => update("ownerName", event.target.value)}
          />
          {errors.ownerName ? (
            <span className="text-sm font-normal text-red-700">
              {errors.ownerName}
            </span>
          ) : null}
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          Email
          <input
            className={`field ${errors.email ? "field-error" : ""}`}
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? (
            <span className="text-sm font-normal text-red-700">{errors.email}</span>
          ) : null}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-navy">
          Phone
          <input
            className={`field ${errors.phone ? "field-error" : ""}`}
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? (
            <span className="text-sm font-normal text-red-700">{errors.phone}</span>
          ) : null}
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-navy">
        Current website, if you have one
        <input
          className={`field ${errors.currentWebsite ? "field-error" : ""}`}
          type="text"
          autoComplete="url"
          placeholder="https://"
          value={form.currentWebsite}
          onChange={(event) => update("currentWebsite", event.target.value)}
        />
        {errors.currentWebsite ? (
          <span className="text-sm font-normal text-red-700">
            {errors.currentWebsite}
          </span>
        ) : null}
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-navy">
        What do you need?
        <textarea
          className={`field min-h-32 ${errors.needs ? "field-error" : ""}`}
          placeholder="A new site for the shop, a booking form, a faster mobile page, Google Maps setup…"
          required
          value={form.needs}
          onChange={(event) => update("needs", event.target.value)}
        />
        {errors.needs ? (
          <span className="text-sm font-normal text-red-700">{errors.needs}</span>
        ) : null}
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-navy">
        Timeline
        <select
          className={`field ${errors.timeline ? "field-error" : ""}`}
          required
          value={form.timeline}
          onChange={(event) => update("timeline", event.target.value)}
        >
          <option value="">Choose a timeline</option>
          {timelines.map((timeline) => (
            <option key={timeline} value={timeline}>
              {timeline}
            </option>
          ))}
        </select>
        {errors.timeline ? (
          <span className="text-sm font-normal text-red-700">
            {errors.timeline}
          </span>
        ) : null}
      </label>
      <button
        className="btn btn-primary mt-1 w-full sm:w-auto"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send project inquiry"}
      </button>
      {message ? <p className="text-sm text-red-700">{message}</p> : null}
      <p className="text-sm text-muted">
        No obligation. You will hear back from Doubra, not a sales queue.
      </p>
    </form>
  );
}
