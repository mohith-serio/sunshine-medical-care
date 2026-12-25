"use client";

import Link from "next/link";
import {
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type FocusEvent,
} from "react";
import { site } from "@/data/site";
import {
  isFormEndpointConfigured,
  submitEnquiry,
  type EnquiryValues,
} from "@/lib/submit-enquiry";

type EnquiryFormProps = {
  compact?: boolean;
  preselectedService?: string;
  serviceOptions: Array<{ slug: string; name: string }>;
};

const fieldNames = ["name", "organisation", "phone", "service", "message", "consent"] as const;
type FieldName = (typeof fieldNames)[number];
type FieldErrors = Partial<Record<FieldName, string>>;
const fieldNameSet: ReadonlySet<string> = new Set(fieldNames);

function isFieldName(value: string): value is FieldName {
  return fieldNameSet.has(value);
}

function validateField(name: FieldName, value: string): string | undefined {
  if (!value.trim()) {
    return name === "consent"
      ? "Please agree to be contacted about your enquiry."
      : "This field is required.";
  }
  if (name === "phone" && value.replace(/\D/g, "").length < 7) {
    return "Enter a valid phone number.";
  }
  return undefined;
}

function formValue(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

const notSubmittedMessage =
  "Your enquiry was not submitted. Please contact us by phone or email.";

function subscribeToHydration() {
  return () => {};
}

function getHydratedSnapshot() {
  return true;
}

function getServerHydrationSnapshot() {
  return false;
}

export function EnquiryForm({
  compact = false,
  preselectedService,
  serviceOptions,
}: EnquiryFormProps) {
  const endpointConfigured = isFormEndpointConfigured(
    site.contactForm.endpoint,
    site.contactForm.enabled,
    site.contactForm.recipientConfirmed,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name;
    if (!isFieldName(field)) return;
    const value = field === "consent" && event.currentTarget instanceof HTMLInputElement
      ? event.currentTarget.checked ? "yes" : ""
      : event.currentTarget.value;
    setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name;
    if (isFieldName(field) && errors[field]) {
      const value = field === "consent" && event.currentTarget instanceof HTMLInputElement
        ? event.currentTarget.checked ? "yes" : ""
        : event.currentTarget.value;
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    }
    if (status && endpointConfigured) setStatus("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!endpointConfigured) {
      setStatus(notSubmittedMessage);
      return;
    }

    const data = new FormData(form);
    if (formValue(data, "_gotcha").trim()) {
      setStatus(notSubmittedMessage);
      form.reset();
      setErrors({});
      return;
    }

    const nextErrors: FieldErrors = {};
    for (const field of fieldNames) {
      const value = field === "consent"
        ? formValue(data, "consent") === "yes" ? "yes" : ""
        : formValue(data, field);
      const error = validateField(field, value);
      if (error) nextErrors[field] = error;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields.");
      const firstInvalid = fieldNames.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const control = form.elements.namedItem(firstInvalid);
        if (control instanceof HTMLElement) control.focus();
      }
      return;
    }

    const selectedService = formValue(data, "service");
    const values: EnquiryValues = {
      name: formValue(data, "name"),
      organisation: formValue(data, "organisation"),
      phone: formValue(data, "phone"),
      service: serviceOptions.find(({ slug }) => slug === selectedService)?.name ?? selectedService,
      message: formValue(data, "message"),
      consent: "yes",
      page: window.location.pathname,
      _gotcha: formValue(data, "_gotcha"),
    };

    setSubmitting(true);
    setStatus("Sending your enquiry…");
    const result = await submitEnquiry(values);
    setSubmitting(false);

    switch (result.status) {
      case "success":
        setStatus("The enquiry service accepted your submission.");
        form.reset();
        setErrors({});
        break;
      case "honeypot":
        setStatus(notSubmittedMessage);
        break;
      case "not-configured":
        setStatus(notSubmittedMessage);
        break;
      case "server-error":
        setStatus("We could not confirm that your enquiry was sent. Please try again.");
        break;
      case "network-error":
        setStatus("We could not connect to the enquiry service. Your enquiry was not confirmed.");
        break;
      case "timeout":
        setStatus("The enquiry request timed out. Your enquiry was not confirmed.");
        break;
    }
  }

  return (
    <form
      className={compact ? "enquiry-form compact-form" : "enquiry-form"}
      method="post"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="enquiry-gotcha">Leave this field empty</label>
        <input
          id="enquiry-gotcha"
          name="_gotcha"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          disabled={!endpointConfigured}
        />
      </div>
      {status && (
        <p
          className={endpointConfigured ? "form-status" : "form-status form-status-error"}
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      )}
      <fieldset className="enquiry-fields" disabled={!endpointConfigured}>
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </label>
        <label>
          Organisation
          <input
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? "organisation-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.organisation && (
            <span className="field-error" id="organisation-error">{errors.organisation}</span>
          )}
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </label>
        <label>
          Service
          <select
            name="service"
            defaultValue={preselectedService ?? ""}
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          >
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((service) => (
              <option value={service.slug} key={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service && <span className="field-error" id="service-error">{errors.service}</span>}
        </label>
        <label className="form-message-field">
          Message
          <textarea
            name="message"
            rows={4}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
        </label>
      </div>
      <div className="consent-field">
        <input
          id="enquiry-consent"
          name="consent"
          type="checkbox"
          value="yes"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        <label htmlFor="enquiry-consent">
          I agree to be contacted about my enquiry and have read the{" "}
          <Link href="/privacy">privacy notice</Link>.
        </label>
      </div>
      {errors.consent && (
        <span className="field-error" id="consent-error">{errors.consent}</span>
      )}
      <button
        className="button button-primary"
        type="submit"
        disabled={!endpointConfigured || submitting || !hydrated}
      >
        {submitting ? "Sending…" : "Send enquiry"}
      </button>
      </fieldset>
    </form>
  );
}
