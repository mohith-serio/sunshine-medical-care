export type PlaceholderData = {
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  whatsappNumbers: string[];
  email: string;
  address: string;
  mapQuery: string;
  officeHours: string;
  legalName: string;
  companyHistory: string;
  mission: string;
  vision: string;
  leadership: string;
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
  privacyPolicyText: string;
  formEndpoint: string;
  canonicalDomain: string;
  openGraphImage: string;
};

export const placeholders: PlaceholderData = {
  phone: "+91 6366931115",
  secondaryPhone: "+91 9606621233",
  whatsapp: "916366931115",
  whatsappNumbers: ["916366931115", "919606621233"],
  email: "sunshine1caremark@gmail.com",
  address: "103/1, Vijayashree Layout, Mylasandra, Bangalore-560059, Karnataka",
  mapQuery: "WF7R+VR Bangaluru, Karnataka",
  officeHours: "[PLACEHOLDER: office hours]",
  legalName: "[PLACEHOLDER: legal company name]",
  companyHistory:
    "Founded in 2017 with a focus on timely, compassionate and reliable care, Sunshine Medical Care began as a small team focused on emergency healthcare. It has grown to support occupational healthcare for industries and corporate companies.",
  mission: "[PLACEHOLDER: approved mission]",
  vision: "[PLACEHOLDER: approved vision]",
  leadership: "[PLACEHOLDER: verified leadership information]",
  social: {
    facebook: "[PLACEHOLDER: Facebook URL]",
    instagram: "[PLACEHOLDER: Instagram URL]",
    linkedin: "[PLACEHOLDER: LinkedIn URL]",
  },
  privacyPolicyText: "[PLACEHOLDER: privacy policy text]",
  formEndpoint: "[PLACEHOLDER: form endpoint]",
  canonicalDomain: "[PLACEHOLDER: canonical domain]",
  openGraphImage: "[PLACEHOLDER: Open Graph image]",
};
