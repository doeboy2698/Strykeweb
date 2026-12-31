"use client";

import { FormEvent, useState } from "react";
import {
  timelines,
  validateInquiry,
  type FieldErrors,
  type InquiryInput,
} from "@/lib/inquiry-schema";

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
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function update<K extends keyof InquiryInput>(key: K, value: InquiryInput[K]) {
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
      <div
        className="rounded-3xl border border-emerald/20 bg-emerald-soft p-6 sm:p-8"
        role="status"
      >
        <p className="section-kicker">Request received</p>
        <h3 className="mt-2 font-serif text-3xl text-navy">
          Thanks, {submittedName}. Your note is in.
        </h3>
        <p className="mt-3 max-w-xl text-slate leading-7">
          Doubra will follow up within one business day to book a free 10-minute
          site review or send a quote. If you would rather talk now, call{" "}
          <a className="font-semibold text-navy underline" href="tel:+16472489281">
            (647) 248-9281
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
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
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
        <Field
          label="Business name"
          error={errors.businessName}
          value={form.businessName}
          onChange={(value) => update("businessName", value)}
          autoComplete="organization"
          required
        />
        <Field
          label="Owner name"
          error={errors.ownerName}
          value={form.ownerName}
          onChange={(value) => update("ownerName", value)}
          autoComplete="name"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Email"
          type="email"
          error={errors.email}
          value={form.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
          required
        />
        <Field
          label="Phone"
          type="tel"
          error={errors.phone}
          value={form.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
          required
        />
      </div>

      <Field
        label="Current website, if you have one"
        error={errors.currentWebsite}
        value={form.currentWebsite}
        onChange={(value) => update("currentWebsite", value)}
        placeholder="https://"
        autoComplete="url"
      />

      <label className="grid gap-1.5 text-sm font-medium text-navy">
        What do you need?
        <textarea
          className={`field min-h-32 ${errors.needs ? "field-error" : ""}`}
          value={form.needs}
          onChange={(event) => update("needs", event.target.value)}
          placeholder="A new site for the shop, a booking form, a faster mobile page, Google Maps setup…"
          required
        />
        {errors.needs ? (
          <span className="text-sm font-normal text-red-700">{errors.needs}</span>
        ) : null}
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-navy">
        Timeline
        <select
          className={`field ${errors.timeline ? "field-error" : ""}`}
          value={form.timeline}
          onChange={(event) => update("timeline", event.target.value)}
          required
        >
          <option value="">Choose a timeline</option>
          {timelines.map((timeline) => (
            <option key={timeline} value={timeline}>
              {timeline}
            </option>
          ))}
        </select>
        {errors.timeline ? (
          <span className="text-sm font-normal text-red-700">{errors.timeline}</span>
        ) : null}
      </label>

      {status === "error" && message ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {message}
        </p>
      ) : null}

      <button
        className="btn btn-primary mt-1 w-full sm:w-auto"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send project inquiry"}
      </button>
      <p className="text-sm text-muted">
        No obligation. You will hear back from Doubra, not a sales queue.
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-navy">
      {label}
      <input
        className={`field ${error ? "field-error" : ""}`}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
      />
      {error ? <span className="text-sm font-normal text-red-700">{error}</span> : null}
    </label>
  );
}
