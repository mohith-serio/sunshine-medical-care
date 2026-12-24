import { placeholders } from "@/data/placeholders";

export type EnquiryValues = {
  name: string;
  organisation: string;
  phone: string;
  service: string;
  message: string;
  consent: "yes";
  page: string;
  _gotcha: string;
};

export type EnquiryResult =
  | { status: "success" }
  | { status: "honeypot" }
  | { status: "server-error" }
  | { status: "network-error" }
  | { status: "timeout" }
  | { status: "not-configured" };

const requestTimeoutMs = 10_000;

export function isFormEndpointConfigured(
  endpoint: string = placeholders.formEndpoint,
): boolean {
  if (!endpoint.trim() || /^\[PLACEHOLDER/i.test(endpoint.trim())) return false;

  try {
    return new URL(endpoint).protocol === "https:";
  } catch {
    return false;
  }
}

export async function submitEnquiry(values: EnquiryValues): Promise<EnquiryResult> {
  const endpoint = placeholders.formEndpoint.trim();
  if (!isFormEndpointConfigured(endpoint)) {
    return { status: "not-configured" };
  }
  if (values._gotcha.trim()) {
    return { status: "honeypot" };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), requestTimeoutMs);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
      signal: controller.signal,
    });

    return response.ok
      ? { status: "success" }
      : { status: "server-error" };
  } catch {
    return controller.signal.aborted
      ? { status: "timeout" }
      : { status: "network-error" };
  } finally {
    clearTimeout(timeoutId);
  }
}
