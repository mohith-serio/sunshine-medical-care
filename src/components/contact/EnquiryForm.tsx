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
            className="button button-whatsapp"
            type="button"
            disabled={openingMethod !== null}
            onClick={(event) => handleAction("whatsapp", event.currentTarget.form)}
          >
            <svg
              className="whatsapp-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M12.04 2a9.84 9.84 0 0 0-8.51 14.78L2.3 21.7l5.08-1.32A9.96 9.96 0 1 0 12.04 2Zm0 18.18a8.13 8.13 0 0 1-4.14-1.14l-.3-.18-3.02.79.8-2.94-.19-.31A8.17 8.17 0 1 1 12.04 20.18Zm4.48-6.12c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.89 2.41 1.01 2.58c.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"
              />
            </svg>
            <span>{openingMethod === "whatsapp" ? "Opening WhatsApp…" : "Continue with WhatsApp"}</span>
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
