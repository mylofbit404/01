import type { Locale } from "./config";

export interface Dictionary {
  meta: { siteName: string; tagline: string; description: string; keywords: string[] };
  skip: string;
  nav: { label: string; home: string; about: string; services: string; portfolio: string; certifications: string; faq: string; contact: string; openMenu: string; closeMenu: string };
  theme: { label: string; light: string; dark: string; toggle: string };
  language: { label: string; en: string; id: string; switchTo: string };
  footer: { copyright: string; builtWith: string; privacy: string; terms: string; accessibility: string; backToTop: string; personal: string };
  cta: { contact: string; viewWork: string; readMore: string; downloadCv: string };
  common: { emptyTitle: string; emptyBody: string; errorTitle: string; errorBody: string; loading: string; newTab: string };
  home: {
    kicker: string; headline: string; sub: string; portraitAlt: string;
    servicesTitle: string; servicesBody: string; workTitle: string; workBody: string;
    certTitle: string; certBody: string; contactTitle: string; contactBody: string; personalNote: string;
  };
  about: { title: string; kicker: string; lead: string; sections: { title: string; body: string }[]; personalTitle: string; personalBody: string; portraitAlt: string };
  services: { title: string; kicker: string; lead: string; processTitle: string; process: { title: string; body: string }[]; note: string; items: { title: string; body: string }[] };
  portfolio: { title: string; kicker: string; lead: string; galleryTitle: string; emptyTitle: string; emptyBody: string; altFallback: string; imageOf: string };
  certifications: { title: string; kicker: string; lead: string; note: string; emptyTitle: string; emptyBody: string; scanAlt: string };
  faq: { title: string; kicker: string; lead: string; emptyTitle: string; emptyBody: string; items: { q: string; a: string }[] };
  contact: { title: string; kicker: string; lead: string; nameLabel: string; emailLabel: string; messageLabel: string; submit: string; phone: string; email: string; note: string; personalNote: string; copy: string; copied: string; copyEmail: string; copyPhone: string; visitEmail: string; visitPhone: string };
  privacy: { title: string; body: string };
  terms: { title: string; body: string };
  accessibility: { title: string; body: string };
  notFound: { title: string; body: string; home: string };
  error: { title: string; body: string; home: string };
}

const PERSON_NAME = "Rizal Hakim";

const en: Dictionary = {
  meta: {
    siteName: PERSON_NAME,
    tagline: "Ship welder. Personal portfolio.",
    description:
      "Personal portfolio of a ship welder. Welding work, shipyard experience, certifications, and contact. Bilingual English and Indonesian.",
    keywords: ["ship welder", "shipyard welder", "welder portfolio", "maritime welding", "structural welding", "ship repair welder"],
  },
  skip: "Skip to main content",
  nav: { label: "Primary", home: "Home", about: "About", services: "Services", portfolio: "Portfolio", certifications: "Certifications", faq: "FAQ", contact: "Contact", openMenu: "Open menu", closeMenu: "Close menu" },
  theme: { label: "Theme", light: "Light", dark: "Dark", toggle: "Toggle light and dark theme" },
  language: { label: "Language", en: "English", id: "Indonesian", switchTo: "Switch language" },
  footer: { copyright: `Personal portfolio of ${PERSON_NAME}.`, builtWith: "Static site. No tracking by default.", privacy: "Privacy", terms: "Terms", accessibility: "Accessibility", backToTop: "Back to top", personal: "Professional ship-welder portfolio." },
  cta: { contact: "Contact", viewWork: "View work", readMore: "Read more", downloadCv: "Download CV" },
  common: { emptyTitle: "Nothing here yet", emptyBody: "No items to show. Add replaceable content in the data files.", errorTitle: "Something went wrong", errorBody: "The page could not be shown.", loading: "Loading", newTab: "opens in a new tab" },
  home: {
    kicker: "Ship welder",
    headline: `${PERSON_NAME}, ship welder.`,
    sub: "Ship and shipyard welding. Quality, safety, and documented work. Professional ship-welder portfolio.",
    portraitAlt: `Ship welding photo.`,
    
    servicesTitle: "What I do",
    servicesBody: "Ship and structural welding, shipyard repair, and maintenance. See services.",
    workTitle: "Selected work",
    workBody: "Ship welding photography.",
    certTitle: "Certifications",
    certBody: "Qualifications and safety. Add your own scans; nothing is invented.",
    contactTitle: "Contact",
    contactBody: "Reach out for work or questions.",
    personalNote: "Professional ship-welder portfolio.",
  },
  about: {
    title: "About",
    kicker: "Personal",
    lead: `${PERSON_NAME} is a ship welder. Professional personal profile.`,
    sections: [
      { title: "Background", body: "Ship-welding background, training, and experience." },
      { title: "Shipyard experience", body: "Shipyard and vessel experience." },
      { title: "Safety", body: "Safety habits, PPE, and quality care." },
      { title: "Values", body: "Craftsmanship, honesty, and safe work." },
    ],
    personalTitle: "Personal note",
    personalBody: "Professional ship-welder portfolio. Quality, safety, and honest work.",
    portraitAlt: `Ship welding photo.`,
  },
  services: {
    title: "Services",
    kicker: "What I do",
    lead: "Professional ship-welding services. Honest scope. Contact for a quote.",
    processTitle: "How it works",
    process: [
      { title: "Request", body: "Tell me what you need." },
      { title: "Assess", body: "I check the job, location, and safety." },
      { title: "Quote", body: "Honest scope. No invented numbers." },
      { title: "Work", body: "Welding with care and documentation." },
      { title: "Quality", body: "Inspection and handover." },
    ],
    note: "Professional ship-welding service. No guarantee beyond what is agreed.",
    items: [
      { title: "Ship welding", body: "Welding on ships and vessels." },
      { title: "Structural welding", body: "Steel structures and fabrication." },
      { title: "Shipyard repair", body: "Repairs in a shipyard or on site." },
      { title: "Maintenance", body: "Ongoing maintenance welding." },
      { title: "Fabrication", body: "Fabrication support. Confirm scope." },
      { title: "Safety and quality", body: "Careful, documented, safe work." },
    ],
  },
  portfolio: {
    title: "Portfolio",
    kicker: "Work",
    lead: "Professional ship-welding work.",
    galleryTitle: "Gallery",
   
    emptyTitle: "No work shown yet",
    emptyBody: "Add replaceable images in the data file.",
    altFallback: "Welding work",
    imageOf: "Image",
  },
  certifications: {
    title: "Certifications",
    kicker: "Qualifications",
    lead: "Certifications and qualifications. Nothing is invented; add your real scans.",
    note: "Only certifications actually held are listed.",
    emptyTitle: "No certifications listed",
    emptyBody: "Add your real certifications in the data file. Scans are replaceable.",
    scanAlt: "Certification scan",
  },
  faq: {
    title: "FAQ",
    kicker: "Questions",
    lead: "Product-specific questions for a ship welder. Not generic filler.",
    emptyTitle: "No questions yet",
    emptyBody: "Add product-specific questions.",
    items: [
      { q: "Do you weld on ships and in shipyards?", a: "Yes, this personal portfolio is for ship and shipyard welding. Confirm specifics on contact." },
      { q: "What languages do you speak?", a: "English and Indonesian are supported on this site. Add your spoken languages." },
      { q: "Do you work on site?", a: "Confirm availability and location on contact. No invented service area." },
      { q: "What certifications do you hold?", a: "See Certifications. Only real certifications are listed; nothing is invented." },
      { q: "How do I request work or a quote?", a: "Use Contact. No backend is required for this static site; contact links work without JavaScript." },
      { q: "Can I replace the photos and media?", a: "Yes. Replace files in public/media. No hardcoded media." },
      { q: "Is this a company?", a: "No. Professional ship-welder portfolio." },
    ],
  },
  contact: {
    title: "Contact",
    kicker: "Personal",
    lead: "Contact a ship welder.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submit: "Send",
    phone: "Phone",
    email: "Email",
    note: "Use the links below.",
   
    personalNote: "Personal contact.", copy: "Copy", copied: "Copied", copyEmail: "Copy email", copyPhone: "Copy phone", visitEmail: "Send email", visitPhone: "Call",
  },
  privacy: { title: "Privacy", body: "This static site does not track you by default. No personal data is collected by this page. Replace this with your real privacy notice. No secrets." },
  terms: { title: "Terms", body: "Personal portfolio. No warranty. Replace with your real terms. " },
  accessibility: { title: "Accessibility", body: "Aimed at WCAG AA. Keyboard, focus, contrast, reduced motion, both themes. Report issues. Replace with your real accessibility statement." },
  notFound: { title: "Page not found", body: "The page you wanted is not here.", home: "Go home" },
  error: { title: "Something went wrong", body: "The page could not be shown.", home: "Go home" },
};

const id: Dictionary = {
  meta: {
    siteName: PERSON_NAME,
    tagline: "Pengelas kapal. Portofolio pribadi.",
    description:
      "Portofolio pribadi seorang pengelas kapal. Pekerjaan pengelasan, pengalaman galangan kapal, sertifikasi, dan kontak. Dwibahasa Inggris dan Indonesia.",
    keywords: ["pengelas kapal", "welder kapal", "portofolio pengelas", "pengelasan maritim", "pengelasan struktur", "pengelas perbaikan kapal"],
  },
  skip: "Lewati ke konten utama",
  nav: { label: "Utama", home: "Beranda", about: "Tentang", services: "Layanan", portfolio: "Portofolio", certifications: "Sertifikasi", faq: "FAQ", contact: "Kontak", openMenu: "Buka menu", closeMenu: "Tutup menu" },
  theme: { label: "Tema", light: "Terang", dark: "Gelap", toggle: "Ganti tema terang dan gelap" },
  language: { label: "Bahasa", en: "Inggris", id: "Indonesia", switchTo: "Ganti bahasa" },
  footer: { copyright: `Portofolio pribadi ${PERSON_NAME}.`, builtWith: "Situs statis. Tanpa pelacakan secara bawaan.", privacy: "Privasi", terms: "Ketentuan", accessibility: "Aksesibilitas", backToTop: "Kembali ke atas", personal: "Portofolio pengelas kapal profesional." },
  cta: { contact: "Kontak", viewWork: "Lihat karya", readMore: "Baca selengkapnya", downloadCv: "Unduh CV" },
  common: { emptyTitle: "Belum ada apa-apa", emptyBody: "Tidak ada item. Tambahkan konten yang bisa diganti di file data.", errorTitle: "Terjadi kesalahan", errorBody: "Halaman tidak dapat ditampilkan.", loading: "Memuat", newTab: "buka di tab baru" },
  home: {
    kicker: "Pengelas kapal",
    headline: `${PERSON_NAME}, pengelas kapal.`,
    sub: "Pengelasan kapal dan galangan kapal. Kualitas, keselamatan, dan pekerjaan terdokumentasi. Portofolio pengelas kapal profesional.",
    portraitAlt: `Foto pengelasan kapal.`,
    
    servicesTitle: "Yang saya lakukan",
    servicesBody: "Pengelasan kapal dan struktur, perbaikan galangan kapal, dan pemeliharaan. Lihat layanan.",
    workTitle: "Pilihan karya",
    workBody: "Foto pengelasan contoh. Media yang bisa diganti.",
    certTitle: "Sertifikasi",
    certBody: "Kualifikasi dan keselamatan. Tambahkan scan Anda; tidak ada yang dikarang.",
    contactTitle: "Kontak",
    contactBody: "Hubungi untuk pekerjaan atau pertanyaan.",
    personalNote: "Portofolio pengelas kapal profesional.",
  },
  about: {
    title: "Tentang",
    kicker: "Pribadi",
    lead: `${PERSON_NAME} adalah pengelas kapal. Profil pribadi profesional.`,
    sections: [
      { title: "Latar belakang", body: "Latar belakang, pelatihan, dan pengalaman pengelasan kapal." },
      { title: "Pengalaman galangan kapal", body: "Pengalaman galangan kapal dan kapal." },
      { title: "Keselamatan", body: "Kebiasaan keselamatan, PPE, dan kualitas." },
      { title: "Nilai", body: "Kerajinan, kejujuran, pekerjaan aman." },
    ],
    personalTitle: "Catatan pribadi",
    personalBody: "Portofolio pengelas kapal profesional. Kualitas, keselamatan, dan pekerjaan jujur.",
    portraitAlt: `Foto pengelasan kapal.`,
  },
  services: {
    title: "Layanan",
    kicker: "Yang saya lakukan",
    lead: "Layanan pengelasan kapal profesional. Lingkup jujur. Hubungi untuk penawaran.",
    processTitle: "Cara kerja",
    process: [
      { title: "Permintaan", body: "Sampaikan kebutuhan Anda." },
      { title: "Penilaian", body: "Saya periksa pekerjaan, lokasi, dan keselamatan." },
      { title: "Penawaran", body: "Lingkup jujur. Tanpa angka karangan." },
      { title: "Pekerjaan", body: "Pengelasan dengan teliti dan dokumentasi." },
      { title: "Kualitas", body: "Inspeksi dan serah terima." },
    ],
    note: "Layanan pengelasan kapal profesional. Tanpa jaminan di luar yang disepakati.",
    items: [
      { title: "Pengelasan kapal", body: "Pengelasan pada kapal." },
      { title: "Pengelasan struktur", body: "Struktur baja dan fabrikasi." },
      { title: "Perbaikan galangan kapal", body: "Perbaikan di galangan kapal atau di lokasi." },
      { title: "Pemeliharaan", body: "Pengelasan pemeliharaan." },
      { title: "Fabrikasi", body: "Dukungan fabrikasi. Konfirmasi lingkup." },
      { title: "Keselamatan dan kualitas", body: "Pekerjaan teliti, terdokumentasi, aman." },
    ],
  },
  portfolio: {
    title: "Portofolio",
    kicker: "Karya",
    lead: "Pekerjaan pengelasan kapal profesional.",
    galleryTitle: "Galeri",
   
    emptyTitle: "Belum ada karya",
    emptyBody: "Tambahkan gambar yang bisa diganti di file data.",
    altFallback: "Pekerjaan pengelasan",
    imageOf: "Gambar",
  },
  certifications: {
    title: "Sertifikasi",
    kicker: "Kualifikasi",
    lead: "Sertifikasi dan kualifikasi. Tidak ada yang dikarang; tambahkan scan asli Anda.",
    note: "Hanya sertifikasi yang benar-benar dimiliki dicantumkan.",
    emptyTitle: "Tidak ada sertifikasi",
    emptyBody: "Tambahkan sertifikasi asli di file data. Scan bisa diganti.",
    scanAlt: "Scan sertifikasi",
  },
  faq: {
    title: "FAQ",
    kicker: "Pertanyaan",
    lead: "Pertanyaan spesifik untuk pengelas kapal. Bukan pengisi generik.",
    emptyTitle: "Belum ada pertanyaan",
    emptyBody: "Tambahkan pertanyaan spesifik.",
    items: [
      { q: "Apakah Anda mengelas kapal dan di galangan kapal?", a: "Ya, portofolio pribadi ini untuk pengelasan kapal dan galangan kapal. Konfirmasi detail di kontak." },
      { q: "Bahasa apa yang Anda bicarakan?", a: "Situs ini mendukung Inggris dan Indonesia. Tambahkan bahasa lisan Anda." },
      { q: "Apakah Anda bekerja di lokasi?", a: "Konfirmasi ketersediaan dan lokasi di kontak. Tidak ada area layanan karangan." },
      { q: "Sertifikasi apa yang Anda miliki?", a: "Lihat Sertifikasi. Hanya sertifikasi asli; tidak ada yang dikarang." },
      { q: "Bagaimana meminta pekerjaan atau penawaran?", a: "Gunakan Kontak. Situs statis ini tidak mengirim formulir ke backend; tautan kontak berfungsi tanpa JavaScript." },
      { q: "Bisakah saya mengganti foto dan media?", a: "Ya. Ganti file di public/media. Tanpa media dikodekan keras." },
      { q: "Apakah ini perusahaan?", a: "Tidak. Portofolio pengelas kapal profesional." },
    ],
  },
  contact: {
    title: "Kontak",
    kicker: "Pribadi",
    lead: "Hubungi pengelas kapal.",
    nameLabel: "Nama",
    emailLabel: "Email",
    messageLabel: "Pesan",
    submit: "Kirim",
    phone: "Telepon",
    email: "Email",
    note: "Gunakan tautan di bawah.",
   
    personalNote: "Kontak pribadi.", copy: "Salin", copied: "Tersalin", copyEmail: "Salin email", copyPhone: "Salin telepon", visitEmail: "Kirim email", visitPhone: "Telepon",
  },
  privacy: { title: "Privasi", body: "Situs statis ini tidak melacak Anda secara bawaan. Tidak ada data pribadi yang dikumpulkan halaman ini. Ganti dengan pemberitahuan privasi asli Anda. Tanpa rahasia." },
  terms: { title: "Ketentuan", body: "Portofolio pribadi. Tanpa jaminan. Ganti dengan ketentuan asli Anda. " },
  accessibility: { title: "Aksesibilitas", body: "Ditujukan WCAG AA. Keyboard, fokus, kontras, gerak berkurang, kedua tema. Laporkan masalah. Ganti dengan pernyataan aksesibilitas asli Anda." },
  notFound: { title: "Halaman tidak ditemukan", body: "Halaman yang Anda cari tidak ada.", home: "Ke beranda" },
  error: { title: "Terjadi kesalahan", body: "Halaman tidak dapat ditampilkan.", home: "Ke beranda" },
};

const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
