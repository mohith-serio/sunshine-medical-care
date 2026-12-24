export type PlaceholderValue = string & {
  readonly placeholderBrand: unique symbol;
};

export type PlaceholderData = {
  phone: PlaceholderValue;
  whatsapp: PlaceholderValue;
  email: PlaceholderValue;
  address: PlaceholderValue;
  officeHours: PlaceholderValue;
  legalName: PlaceholderValue;
  companyHistory: PlaceholderValue;
  mission: PlaceholderValue;
  vision: PlaceholderValue;
  leadership: PlaceholderValue;
  social: {
    facebook: PlaceholderValue;
    instagram: PlaceholderValue;
    linkedin: PlaceholderValue;
  };
  privacyPolicyText: PlaceholderValue;
  formEndpoint: PlaceholderValue;
  canonicalDomain: PlaceholderValue;
  openGraphImage: PlaceholderValue;
};

export const placeholders: PlaceholderData = {
  phone: "[PLACEHOLDER: phone number]" as PlaceholderValue,
  whatsapp: "[PLACEHOLDER: WhatsApp number]" as PlaceholderValue,
  email: "[PLACEHOLDER: email address]" as PlaceholderValue,
  address: "[PLACEHOLDER: address]" as PlaceholderValue,
  officeHours: "[PLACEHOLDER: office hours]" as PlaceholderValue,
  legalName: "[PLACEHOLDER: legal company name]" as PlaceholderValue,
  companyHistory: "[PLACEHOLDER: verified company history]" as PlaceholderValue,
  mission: "[PLACEHOLDER: approved mission]" as PlaceholderValue,
  vision: "[PLACEHOLDER: approved vision]" as PlaceholderValue,
  leadership: "[PLACEHOLDER: verified leadership information]" as PlaceholderValue,
  social: {
    facebook: "[PLACEHOLDER: Facebook URL]" as PlaceholderValue,
    instagram: "[PLACEHOLDER: Instagram URL]" as PlaceholderValue,
    linkedin: "[PLACEHOLDER: LinkedIn URL]" as PlaceholderValue,
  },
  privacyPolicyText: "[PLACEHOLDER: privacy policy text]" as PlaceholderValue,
  formEndpoint: "[PLACEHOLDER: form endpoint]" as PlaceholderValue,
  canonicalDomain: "[PLACEHOLDER: canonical domain]" as PlaceholderValue,
  openGraphImage: "[PLACEHOLDER: Open Graph image]" as PlaceholderValue,
};
