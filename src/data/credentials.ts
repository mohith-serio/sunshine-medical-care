export type Credential = {
  name: string;
  issuer: string;
  verificationUrl: string;
  status: "verified";
};

export const credentials: Credential[] = [];
