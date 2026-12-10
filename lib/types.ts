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

// ---- Market grounds (digital twin) ----
export type ZoneKind = "gate" | "dates" | "crafts" | "food" | "family" | "stage";
export interface Zone {
  id: string;
  name: L;
  kind: ZoneKind;
  x: number; y: number; w: number; d: number; // metres, plan view (x east, y south)
  capacity: number; // people at once
}
export type PlotStatus = "free" | "held" | "pending" | "approved" | "occupied";
export interface Plot {
  id: string;
  code: string;
  zoneId: string;
  x: number; y: number; w: number; d: number;
  aisleY: number; // centre line of the aisle this plot faces
  maxH: number;
  fee: number;
  power: boolean;
  status: PlotStatus;
  producerId?: string;
  design?: StallDesign;
}
export type Tpl = "tent" | "arish" | "canopy";
export interface StallDesign {
  tpl: Tpl;
  w: number; d: number; h: number;
  color: string;
  signEn: string;
  signAr: string;
  counter: boolean;
  shade: boolean;
  lights: boolean;
  extinguisher: boolean;
}
export interface Application {
  id: string;
  producerId: string;
  plotId: string;
  design: StallDesign;
  status: "pending" | "approved" | "changes";
  note?: string;
  at: string;
}
export type ShiftRole = "steward" | "stall_help" | "info" | "parking";
export interface Shift {
  id: string;
  zoneId: string;
  role: ShiftRole;
  day: string;
  start: string;
  end: string;
  hours: number;
  rate: number; // AED per hour
  youthId?: string;
  status: "open" | "taken" | "in_progress" | "done";
}

/** Organizer's event settings, set once in /admin/setup. */
export interface EventCfg {
  nameEn: string;
  nameAr: string;
  start: string; // yyyy-mm-dd
  end: string;
  opens: string; // HH:MM
  closes: string;
  applyBy: string;
  docs: { licence: boolean; food: boolean; extinguisher: boolean };
  youthRate: number;
  setupDone: boolean;
}

/** In-app message between roles. `to` is a producer id, a youth id, or "organizer". */
export interface Msg {
  id: string;
  to: string;
  en: string;
  ar: string;
  href: string;
  at: string;
  read: boolean;
  ref?: string; // what it is about, e.g. a plot code

}
