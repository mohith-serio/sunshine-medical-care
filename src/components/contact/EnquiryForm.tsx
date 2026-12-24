"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { isRealValue, site } from "@/data/site";

type EnquiryFormProps = {
  compact?: boolean;
  preselectedService?: string;
};

export function EnquiryForm({
  compact = false,
  preselectedService,
}: EnquiryFormProps) {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const organisation = String(data.get("organisation") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();

    if (!name || !organisation || !phone || !service) {
      setStatus("Please complete all required fields.");
      return;
    }

    if (!isRealValue(site.formEndpoint)) {
      setStatus("The enquiry provider is not configured. No information was sent.");
      return;
    }

    setStatus("Your enquiry is ready to submit.");
  }

  return (
    <form
      className={compact ? "enquiry-form compact-form" : "enquiry-form"}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-grid">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Organisation
          <input name="organisation" type="organization" autoComplete="organization" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label>
          Service
          <select name="service" defaultValue={preselectedService ?? ""} required>
            <option value="" disabled>Select a service</option>
            {services.map((service) => (
              <option value={service.name} key={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button className="button button-primary" type="submit">
        Talk to our team
      </button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
