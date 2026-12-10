export type Lang = "en" | "ar";
export type L = { en: string; ar: string };
export type Phase = "festival" | "after" | "offseason" | "july";
export type Origin = "uae_national" | "uae_resident" | "gcc" | "other" | "not_stated";

export interface Producer {
  id: string;
  slug: string;
  name: L;
  owner: L;
  village: L;
  story: L;
  category: "dates" | "honey" | "crafts" | "sea" | "food" | "greens";
  emoji: string;
  whatsapp: string;
  color: string;
}

export interface Product {
  id: string;
  producerId: string;
  name: L;
  unit: L;
  price: number;
  emoji: string;
  kind: "product" | "box" | "rutab" | "sponsorship" | "visit";
  restricted?: boolean;
  aiDraft?: boolean;
}

export interface Registry {
  palms?: number;
  varieties: string[];
  family?: number;
  licence: "yes" | "no" | "unsure";
  farmReg: "yes" | "no" | "unsure";
  homeFood: "yes" | "no" | "unsure";
}

export interface Youth {
  id: string;
  slug: string;
  name: L;
  age: number;
  town: L;
  languages: string[];
  licensed: boolean;
  badges: string[];
  rate: number;
}

export interface TourBooking {
  id: string;
  youthId: string;
  station: "liwa" | "madinat_zayed";
  arrival: string;
  destination: string;
  status: "requested" | "accepted" | "in_progress" | "done";
  fee: number;
  hours: number;
}

export type ImpactType =
  | "order"
  | "preorder"
  | "sponsorship"
  | "visit"
  | "pickup"
  | "youth_hours"
  | "stamp"
  | "follow"
  | "scan";

export interface ImpactEvent {
  id: string;
  type: ImpactType;
  amount: number;
  count: number;
  hours?: number;
  repeat?: number;
  producerId?: string;
  youthId?: string;
  siteId?: string;
  phase: Phase;
  origin: Origin;
  live?: boolean;
  label?: string;
}
