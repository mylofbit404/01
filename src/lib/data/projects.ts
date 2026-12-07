export interface ProjectItem {
  slug: string;
  title: { en: string; id: string };
  body: { en: string; id: string };
  image: string;
  imageWebp?: string;
  imageAlt: { en: string; id: string };
  before?: string;
  after?: string;
  sample: boolean;
}

export const projects: ProjectItem[] = [
  { slug: "ship-welding", title: { en: "Ship welding", id: "Pengelasan kapal" }, body: { en: "Arc welding on ship steel.", id: "Pengelasan busur pada baja kapal." }, image: "/media/gallery/0001.jpg", imageAlt: { en: "Ship welding on steel.", id: "Pengelasan kapal pada baja." }, sample: false },
  { slug: "maritime-welding", title: { en: "Maritime welding", id: "Pengelasan maritim" }, body: { en: "Welding in a maritime context.", id: "Pengelasan dalam konteks maritim." }, image: "/media/gallery/0002.jpg", imageAlt: { en: "Maritime welding.", id: "Pengelasan maritim." }, sample: false },
  { slug: "shipyard-work", title: { en: "Shipyard work", id: "Kerja galangan kapal" }, body: { en: "Welding in a shipyard.", id: "Pengelasan di galangan kapal." }, image: "/media/gallery/0003.jpg", imageAlt: { en: "Shipyard welding.", id: "Pengelasan galangan kapal." }, sample: false },
];
