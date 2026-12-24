export type Credential = {
  name: string;
  issuer: string;
  verificationUrl?: string;
};

export const credentials: Credential[] = [];
