"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type FocusEvent } from "react";
import { site } from "@/data/site";
import {
  getEmailEnquiryHref,
  getWhatsAppEnquiryHref,
  MAX_EXTERNAL_ENQUIRY_HREF_LENGTH,
  type EnquiryDetails,
} from "@/lib/enquiry";

type EnquiryFormProps = {
  preselectedService?: string;
  serviceOptions: Array<{ slug: string; name: string }>;
};

const fieldNames = ["name", "phone", "email", "service", "message"] as const;
type FieldName = (typeof fieldNames)[number];
type FieldErrors = Partial<Record<FieldName, string>>;
type EnquiryMethod = "whatsapp" | "email";

const fieldMaxLengths: Partial<Record<FieldName, number>> = {
  name: 100,
  phone: 20,
  email: 254,
  message: 2000,
};

const fieldLabels: Record<FieldName, string> = {
  name: "Full name",
  phone: "Phone number",
  email: "Email address",
  service: "Service interested in",
  message: "Enquiry message",
};

function isFieldName(value: string): value is FieldName {
  return fieldNames.some((field) => field === value);
}

function validateField(
  name: FieldName,
  value: string,
  serviceOptions: EnquiryFormProps["serviceOptions"],
): string | undefined {
  const maxLength = fieldMaxLengths[name];
  if (maxLength !== undefined && value.length > maxLength) {
    return `${fieldLabels[name]} must be ${maxLength} characters or fewer.`;
  }

  const normalizedValue = value.trim();
  if (!normalizedValue) return "This field is required.";

  if (name === "phone") {
    const digits = normalizedValue.replace(/\D/g, "");
    if (!/^\+?[0-9\s().-]+$/.test(normalizedValue) || digits.length < 7 || digits.length > 15) {
      return "Enter a valid phone number with 7 to 15 digits.";
    }
  }

  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedValue)) {
    return "Enter a valid email address.";
  }

  if (name === "service" && !serviceOptions.some(({ slug }) => slug === normalizedValue)) {
    return "Choose a service from the list.";
  }

  return undefined;
}

function formValue(data: FormData, name: FieldName): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export function EnquiryForm({
  preselectedService,
  serviceOptions,
}: EnquiryFormProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [statusError, setStatusError] = useState(false);
  const [openingMethod, setOpeningMethod] = useState<EnquiryMethod | null>(null);
  const openingRef = useRef(false);
  const openingTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (openingTimerRef.current !== null) {
      window.clearTimeout(openingTimerRef.current);
    }
  }, []);

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name;
    if (!isFieldName(field)) return;
    const value = event.currentTarget.value;
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, value, serviceOptions),
    }));
  }

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget.name;
    const value = event.currentTarget.value;
    if (isFieldName(field) && errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: validateField(field, value, serviceOptions),
      }));
    }
    if (status) {
      setStatus("");
      setStatusError(false);
    }
    if (isFieldName(field)) {
      const maxLength = fieldMaxLengths[field];
      if (maxLength !== undefined && value.length === maxLength) {
        setStatus(`${fieldLabels[field]} reached the ${maxLength}-character limit.`);
        setStatusError(false);
      }
    }
  }

  function handleAction(method: EnquiryMethod, form: HTMLFormElement | null) {
    if (openingRef.current) return;
    if (!form) {
      setStatus("Unable to read your enquiry. Please refresh the page and try again.");
      setStatusError(true);
      return;
    }

    const data = new FormData(form);
    const nextErrors: FieldErrors = {};

    for (const field of fieldNames) {
      const error = validateField(field, formValue(data, field), serviceOptions);
      if (error) nextErrors[field] = error;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields before continuing.");
      setStatusError(true);
      const firstInvalid = fieldNames.find((field) => nextErrors[field]);
      const control = firstInvalid && form.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    const serviceSlug = formValue(data, "service");
    const service = serviceOptions.find(({ slug }) => slug === serviceSlug);
    if (!service) {
      setErrors((current) => ({
        ...current,
        service: "Choose a service from the list.",
      }));
      setStatus("Please choose a service before continuing.");
      setStatusError(true);
      return;
    }

    const details: EnquiryDetails = {
      name: formValue(data, "name").trim(),
      phone: formValue(data, "phone").trim(),
      email: formValue(data, "email").trim(),
      service: service.name,
      message: formValue(data, "message").trim(),
    };
    const href = method === "email"
      ? getEmailEnquiryHref(details)
      : getWhatsAppEnquiryHref(site.contact.whatsapp, details);

    if (!href) {
      setStatus("WhatsApp is unavailable. Please continue with Email or contact us by phone.");
      setStatusError(true);
      return;
    }

    if (href.length > MAX_EXTERNAL_ENQUIRY_HREF_LENGTH) {
      setStatus("This enquiry is too long to open in a message. Please shorten it and try again.");
      setStatusError(true);
      return;
    }

    const destination = window.open(href, "_blank");
    if (!destination) {
      setStatus("Your browser blocked the new window. Allow pop-ups and try again.");
      setStatusError(true);
      return;
    }

    destination.opener = null;
    openingRef.current = true;
    setOpeningMethod(method);
    setStatus(
      method === "whatsapp"
        ? "WhatsApp has opened with your enquiry details. Please press Send to complete your enquiry."
        : "Your email application has opened with your enquiry details. Please press Send to complete your enquiry.",
    );
    setStatusError(false);
    openingTimerRef.current = window.setTimeout(() => {
      openingRef.current = false;
      openingTimerRef.current = null;
      setOpeningMethod(null);
    }, 1200);
  }

  return (
    <form
      className="enquiry-form"
      onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
      noValidate
    >
      {status && (
        <p
          className={statusError ? "form-status form-status-error" : "form-status"}
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      )}
      <fieldset className="enquiry-fields">
        <legend className="sr-only">Enquiry details</legend>
        <div className="form-grid">
          <label>
            Full name
            <input
              name="name"
              type="text"
              autoComplete="name"
              maxLength={fieldMaxLengths.name}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={fieldMaxLengths.phone}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={fieldMaxLengths.email}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
          </label>
          <label>
            Service interested in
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
            Enquiry message
            <textarea
              name="message"
              rows={4}
              maxLength={fieldMaxLengths.message}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
          </label>
        </div>
        <div className="enquiry-actions">
          <button
            className="button button-primary"
            type="button"
            disabled={openingMethod !== null}
            onClick={(event) => handleAction("whatsapp", event.currentTarget.form)}
          >
            {openingMethod === "whatsapp" ? "Opening WhatsApp…" : "Continue with WhatsApp"}
          </button>
          <button
            className="button button-outline"
            type="button"
            disabled={openingMethod !== null}
            onClick={(event) => handleAction("email", event.currentTarget.form)}
          >
            {openingMethod === "email" ? "Opening Email…" : "Continue with Email"}
          </button>
        </div>
        <p className="enquiry-help">
          Nothing is sent until you press Send in WhatsApp or your email application. Email requires a
          configured email application. See our <Link href="/privacy">privacy notice</Link>.
        </p>
      </fieldset>
    </form>
  );
}
