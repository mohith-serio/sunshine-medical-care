import { isRealValue, site } from "@/data/site";

export type EnquiryValues = {
  name: string;
  organisation: string;
  phone: string;
  service: string;
};

export type EnquiryResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "failed" };

export async function submitEnquiry(values: EnquiryValues): Promise<EnquiryResult> {
  if (!isRealValue(site.formEndpoint)) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    return response.ok
      ? { ok: true }
      : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
