export interface SalonInfo {
  id: string;
  label: string;
  address: string;
  phone?: string;
  hours?: string;
}

export const CONCIERGE_CONTACT = {
  email: "concierge@maisonvaucher.in",
  phone: "+91 22 4890 1920",
  phoneHref: "tel:+912248901920",
  whatsappHref: "https://wa.me/912248901920",
  instagramHref: "https://instagram.com/maisonvaucher",
  journalHref: "/about",
  conciergeHref: "/concierge",
} as const;

export const LEGAL_ENTITY = {
  companyName: "Maison Vaucher India Pvt. Ltd.",
  cin: "U52399MH2024PTC419820",
  gstin: "27AAACM9842L1Z5",
  registeredOffice: "18 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001, India",
  grievanceOfficer: {
    name: "Siddharth Kulkarni",
    designation: "Grievance & Compliance Officer",
    email: "grievance@maisonvaucher.in",
    phone: "+91 22 4890 1920",
    hours: "Mon–Sat, 10:00–18:00 IST",
  },
} as const;

export const salons: SalonInfo[] = [
  {
    id: "mumbai",
    label: "MUMBAI FLAGSHIP",
    address: "18 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001",
    phone: CONCIERGE_CONTACT.phone,
    hours: "Mon–Sat 11:00–19:30 IST",
  },
  {
    id: "geneva",
    label: "GENEVA ATELIER",
    address: "Rue du Rhône 42, 1204 Genève, Switzerland",
  },
];
