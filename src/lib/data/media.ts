export interface MediaEntry { slot: string; file: string; width: number; height: number; alt: { en: string; id: string }; license: string; credit: string; sample: boolean; replaceableName: string }

export const mediaManifest: MediaEntry[] = [
  { slot: "brand/logo", file: "/brand/logo.svg", width: 256, height: 256, alt: { en: "Rizal Hakim logo", id: "Logo Rizal Hakim" }, license: "original", credit: "sample", sample: true, replaceableName: "logo.svg" },
  { slot: "favicon", file: "/favicon.svg", width: 32, height: 32, alt: { en: "", id: "" }, license: "original", credit: "sample", sample: true, replaceableName: "favicon.svg" },
  { slot: "og/default", file: "/og/og-default.png", width: 1200, height: 630, alt: { en: "Rizal Hakim. Personal portfolio.", id: "Rizal Hakim. Portofolio pribadi." }, license: "original", credit: "sample", sample: true, replaceableName: "og-default.png" },
  { slot: "portrait", file: "/media/portrait/portrait.jpg", width: 1200, height: 1200, alt: { en: "Portrait of Rizal Hakim.", id: "Potret Rizal Hakim." }, license: "sample", credit: "sample; replace with real photo", sample: true, replaceableName: "portrait.jpg" },
  { slot: "hero", file: "/media/hero/hero.jpg", width: 1600, height: 900, alt: { en: "Welding work sample", id: "Contoh pekerjaan pengelasan" }, license: "sample", credit: "sample; replace", sample: true, replaceableName: "hero.jpg" },
  { slot: "gallery/0001", file: "/media/gallery/0001.jpg", width: 1200, height: 900, alt: { en: "Sample welding seam", id: "Sambungan pengelasan contoh" }, license: "sample", credit: "sample; replace", sample: true, replaceableName: "0001.jpg" },
  { slot: "gallery/0002", file: "/media/gallery/0002.jpg", width: 1200, height: 900, alt: { en: "Sample structural weld", id: "Pengelasan struktur contoh" }, license: "sample", credit: "sample; replace", sample: true, replaceableName: "0002.jpg" },
  { slot: "gallery/0003", file: "/media/gallery/0003.jpg", width: 1200, height: 900, alt: { en: "Sample shipyard work", id: "Kerja galangan kapal contoh" }, license: "sample", credit: "sample; replace", sample: true, replaceableName: "0003.jpg" },
];
