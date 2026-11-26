// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.
import type { ImageMetadata } from "astro";
import kruk from "../assets/doctors/kruk.jpg";
import vanchak from "../assets/doctors/vanchak.jpg";
import sviderska from "../assets/doctors/sviderska.jpg";
import kalyniuk from "../assets/doctors/kalyniuk.jpg";
import volochii from "../assets/doctors/volochii.jpg";
import makarchuk from "../assets/doctors/makarchuk.jpg";
import kostetska from "../assets/doctors/kostetska.jpg";
import prot1 from "../assets/works/prot-1.jpg";
import prot2 from "../assets/works/prot-2.jpg";
import prot3 from "../assets/works/prot-3.jpg";
import kar1 from "../assets/works/kar-1.jpg";
import kar2 from "../assets/works/kar-2.jpg";
import kar3 from "../assets/works/kar-3.jpg";
import vid1 from "../assets/works/vid-1.jpg";
import vid2 from "../assets/works/vid-2.jpg";
import vid3 from "../assets/works/vid-3.jpg";
import imp1 from "../assets/works/imp-1.jpg";
import imp2 from "../assets/works/imp-2.jpg";

// company.contacts
export const contacts = {
  phoneMain: { href: "tel:+380506509777", label: "050\u00A0650\u00A097\u00A077", full: "+38\u00A0050\u00A0650\u00A097\u00A077" },
  phoneAlt: { href: "tel:+380666509777", label: "066\u00A0650\u00A097\u00A077", full: "+38\u00A0066\u00A0650\u00A097\u00A077" },
  email: "dentalstar.if@gmail.com",
  mailto:
    "mailto:dentalstar.if@gmail.com?subject=" +
    encodeURIComponent("Запис на консультацію") +
    "&body=" +
    encodeURIComponent("Ім'я:\nТелефон:\nЩо турбує:\n"),
  city: "м. Івано-Франківськ",
  street: "вул. Молодіжна, 55",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Івано-Франківськ, вул. Молодіжна, 55"),
};

// socials (status confirmed); followers — socials[instagram].followers
export const socials = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/dentalstar.if/", note: "89,7 тис. підписників" },
  { id: "facebook", name: "Facebook", href: "https://www.facebook.com/DentalStar.if", note: "" },
  { id: "youtube", name: "YouTube", href: "https://www.youtube.com/channel/UCTi98anHQ0TyzIHfNb4-Kig", note: "" },
] as const;

export interface Doctor {
  id: string;
  name: string;
  role: string;
  exp: string;
  photo: ImageMetadata;
}

// C-002 (names, specialisation, experience exactly as on /pro-nas/); C-001 founder. Biographies are not used (C-003).
export const doctors: Doctor[] = [
  { id: "kruk", name: "Юрій Крук", role: "Хірург, засновник клініки", exp: "10 років досвіду", photo: kruk },
  { id: "vanchak", name: "Ірина Ванчак", role: "Терапевт-пародонтолог", exp: "21 рік досвіду", photo: vanchak },
  { id: "sviderska", name: "Мар'яна Свідерська", role: "Терапевт", exp: "9 років досвіду", photo: sviderska },
  { id: "kalyniuk", name: "Назар Калинюк", role: "Ортопед, робота під мікроскопом", exp: "12 років досвіду", photo: kalyniuk },
  { id: "volochii", name: "Тарас Волочій", role: "Ендодонтист, робота під мікроскопом", exp: "9 років досвіду", photo: volochii },
  { id: "makarchuk", name: "Роман Макарчук", role: "Хірург", exp: "23 роки досвіду", photo: makarchuk },
  { id: "kostetska", name: "Оксана Костецька", role: "Ортодонт", exp: "7 років досвіду", photo: kostetska },
];

export const doctorById = (id: string): Doctor => {
  const d = doctors.find((x) => x.id === id);
  if (!d) throw new Error(`Unknown doctor ${id}`);
  return d;
};

export interface Direction {
  id: string;
  name: string;
  services: string[];
  doctors: string[]; // only where the specialisation is stated directly (C-002)
}

// company.business_lines + company.products_services
export const directions: Direction[] = [
  { id: "likuvannya-zubiv", name: "Лікування зубів", services: ["Лікування карієсу", "Пломбування зубів", "Художня реставрація"], doctors: ["sviderska", "vanchak"] },
  { id: "diagnostyka", name: "Діагностика", services: ["Консультація стоматолога", "Рентген зубів", "3D-сканування щелепи"], doctors: [] },
  { id: "endodontiya", name: "Ендодонтія", services: ["Лікування захворювань ясен", "Лікування пульпіту", "Лікування гінгівіту", "Лікування пародонтиту", "Пломбування кореневих каналів"], doctors: ["volochii"] },
  { id: "ortodontiya", name: "Ортодонтія", services: ["Консультація ортодонта", "Металеві брекети", "Керамічні брекети", "Елайнери", "Капи від бруксизму"], doctors: ["kostetska"] },
  { id: "implantatsiya", name: "Імплантація", services: ["Імпланти Straumann", "Імпланти Dio", "Синус-ліфтинг"], doctors: [] },
  { id: "protezuvannya", name: "Протезування зубів", services: ["Металокерамічні коронки", "Цирконієві коронки", "Безметалеві коронки", "Безкаркасні коронки E-max", "Вініри", "Знімні зубні протези"], doctors: ["kalyniuk"] },
  { id: "khirurhiya", name: "Хірургія", services: ["Видалення зубів", "Видалення зуба мудрості", "Лікування альвеоліту", "Френулопластика", "Видалення грудочок Біша", "Анестезія"], doctors: ["kruk", "makarchuk"] },
  { id: "hihiyena", name: "Гігієна", services: ["Чистка зубів Air Flow EMS за протоколом GBT", "Відбілювання зубів"], doctors: [] },
];

export interface WorkGroup {
  id: string;
  name: string;
  photos: ImageMetadata[];
}

// C-007: /portfolio/ before/after photos by category, no case descriptions.
export const works: WorkGroup[] = [
  { id: "protezuvannya", name: "Протезування зубів", photos: [prot1, prot2, prot3] },
  { id: "kariyes", name: "Лікування карієсу", photos: [kar1, kar2, kar3] },
  { id: "vidbilyuvannya", name: "Відбілювання зубів", photos: [vid1, vid2, vid3] },
  { id: "implantatsiya", name: "Імплантація", photos: [imp1, imp2] },
];
