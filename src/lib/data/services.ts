export interface ServiceItem { key: string; title: { en: string; id: string }; body: { en: string; id: string } }

export const services: ServiceItem[] = [
  { key: "ship-welding", title: { en: "Ship welding", id: "Pengelasan kapal" }, body: { en: "Welding on ships and vessels.", id: "Pengelasan pada kapal." } },
  { key: "structural-welding", title: { en: "Structural welding", id: "Pengelasan struktur" }, body: { en: "Steel structures and fabrication.", id: "Struktur baja dan fabrikasi." } },
  { key: "shipyard-repair", title: { en: "Shipyard repair", id: "Perbaikan galangan kapal" }, body: { en: "Repairs in a shipyard or on site.", id: "Perbaikan di galangan kapal atau di lokasi." } },
  { key: "maintenance", title: { en: "Maintenance", id: "Pemeliharaan" }, body: { en: "Ongoing maintenance welding.", id: "Pengelasan pemeliharaan." } },
  { key: "fabrication", title: { en: "Fabrication", id: "Fabrikasi" }, body: { en: "Fabrication support. Confirm scope.", id: "Dukungan fabrikasi. Konfirmasi lingkup." } },
  { key: "safety-quality", title: { en: "Safety and quality", id: "Keselamatan dan kualitas" }, body: { en: "Careful, documented, safe work.", id: "Pekerjaan teliti, terdokumentasi, aman." } },
];
