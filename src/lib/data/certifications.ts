export interface CertificationItem {
  id: string;
  name: { en: string; id: string };
  issuer?: { en: string; id: string };
  scan?: string;
  scanAlt?: { en: string; id: string };
  placeholder: boolean;
  sample: boolean;
}

export const certifications: CertificationItem[] = [];
