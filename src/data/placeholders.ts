export type PlaceholderData = {
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  whatsappNumbers: string[];
  email: string;
  address: string;
  mapQuery: string;
  mapUrl: string;
  mapConfirmed: boolean;
  officeHours: string;
  legalName: string;
  companyHistory: string;
};

export const placeholders: PlaceholderData = {
  phone: "+91 6366931115",
  secondaryPhone: "+91 9606621233",
  whatsapp: "919606621233",
  whatsappNumbers: ["916366931115", "919606621233"],
  email: "sunshine1caremark@gmail.com",
  address: "103/1, Vijayashree Layout, Mylasandra, Bangalore-560059, Karnataka",
  mapQuery: "WF7R+VR Bangaluru, Karnataka",
  mapUrl: "https://maps.app.goo.gl/hhVP59ErTQehxwDa9?g_st=ac",
  // Do not show until the client confirms the address (PIN 560059 in client document vs 560060 in the Google listing).
  mapConfirmed: false,
  officeHours: "Open 24 hours, Monday–Sunday",
  legalName: "SUNSHINE MEDICAL CARE",
  companyHistory:
    "Founded in 2017 with a focus on timely, compassionate and reliable care, Sunshine Medical Care began as a small team focused on emergency healthcare. It has grown to support occupational healthcare for industries and corporate companies.",
};
