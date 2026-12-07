export interface PersonProfile {
  name: string;
  role: { en: string; id: string };
  summary: { en: string; id: string };
  portrait: string;
  portraitAlt: { en: string; id: string };
  knowsAbout: string[];
  knowsLanguage: string[];
  hasCredential: { name: string; sourcePlaceholder: boolean }[];
  worksFor?: never;
  employer?: never;
  company?: never;
}

export const person: PersonProfile = {
  name: "Rizal Hakim",
  role: { en: "Ship Welder", id: "Pengelas Kapal" },
  summary: {
    en: "Ship welder with experience in shipyard structural welding, ship repair, and maritime maintenance. Professional ship-welder portfolio. Certifications are listed only if actually held.",
    id: "Pengelas kapal dengan pengalaman pengelasan struktur galangan kapal, perbaikan kapal, dan pemeliharaan maritim. Portofolio pengelas kapal profesional. Sertifikasi dicantumkan hanya jika benar-benar dimiliki.",
  },
  portrait: "/media/hero/hero.jpg",
  portraitAlt: { en: "Ship welding photo.", id: "Foto pengelasan kapal." },
  knowsAbout: ["Ship welding", "Structural welding", "Shipyard repair", "Welding safety", "Maritime welding"],
  knowsLanguage: ["English", "Indonesian"],
  hasCredential: [],
};
