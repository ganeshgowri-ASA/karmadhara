// JMS (Joint Measurement Sheet) Tracker - Data Model & Mock Data
// 200+ rows with realistic distributions for a generic measurement sheet approval workflow

export type JMSStatus =
  | "Released by A3"
  | "Rejected by A1"
  | "Pending with QSD"
  | "Pending with A3"
  | "Pending with A2"
  | "Pending with A1"
  | "Pending for Invoice upload"
  | "JMS Deleted"
  | "Draft";

export type ScrollStatus =
  | "Vetting-Complete"
  | "Pending"
  | "Vetting-Defective"
  | "Pending Clarification"
  | "Passed by Accounts"
  | "Partly Adjusted/Paid"
  | "Adjusted/Paid";

export type PurchasingGroup = "4M4" | "4M3" | "40" | "356" | "351" | "3RM";

export interface JMSRecord {
  id: number;
  sheet_number: string;
  net_amount: number;
  status: JMSStatus;
  purchasing_group: PurchasingGroup;
  plant: string;
  contractor_name: string;
  contractor_id: string;
  a1_name: string;
  a2_name: string;
  qsd_name: string;
  a3_name: string;
  a1_jms_aging: number;
  a2_jms_aging: number;
  qsd_jms_aging: number;
  invoice_aging: number;
  a3_jms_aging: number;
  scroll_number: string;
  scroll_status: ScrollStatus;
  invoice_number: string;
  invoice_amount: number;
  created_date: string;
}

const statuses: JMSStatus[] = [
  "Released by A3",
  "Rejected by A1",
  "Pending with QSD",
  "Pending with A3",
  "Pending with A2",
  "Pending with A1",
  "Pending for Invoice upload",
  "JMS Deleted",
  "Draft",
];

// Weighted distribution for statuses (index maps to statuses array)
const statusWeights = [30, 8, 14, 12, 12, 12, 8, 3, 1];

const purchasingGroups: PurchasingGroup[] = ["4M4", "4M3", "40", "356", "351", "3RM"];

const plants = [
  "3611", "3612", "3613", "3614", "3615",
  "3621", "3622", "3623", "3624", "3625",
  "3631", "3632", "3633", "3634", "3635",
  "3641",
];

const a1Names = [
  "Rajesh Kumar", "Priya Sharma", "Amit Patel", "Sunita Verma",
  "Vijay Singh", "Neha Gupta", "Suresh Menon",
];

const a2Names = [
  "Deepak Gupta", "Meena Nair", "Suresh Reddy", "Kavitha Pillai",
  "Ramesh Joshi", "Anjali Kapoor",
];

const qsdNames = [
  "Anand Kumar", "Sita Devi", "Mohan Lal", "Geeta Iyer", "Rajan Thomas",
];

const a3Names = [
  "Harish Sharma", "Usha Rani", "Prakash Mehta", "Nalini Bose",
];

const contractors = [
  { name: "ABC Construction Ltd", id: "CONT001" },
  { name: "XYZ Engineering Works", id: "CONT002" },
  { name: "PQR Infrastructure Pvt Ltd", id: "CONT003" },
  { name: "Sunrise Civil Works", id: "CONT004" },
  { name: "Delta Contractors", id: "CONT005" },
  { name: "Omega Projects Ltd", id: "CONT006" },
  { name: "Pioneer Builders", id: "CONT007" },
  { name: "Global Engineering Co", id: "CONT008" },
  { name: "Reliable Works Pvt Ltd", id: "CONT009" },
  { name: "Apex Infrastructure", id: "CONT010" },
  { name: "Zenith Constructions", id: "CONT011" },
  { name: "National Civil Services", id: "CONT012" },
  { name: "Prime Contractors Ltd", id: "CONT013" },
  { name: "Allied Construction Group", id: "CONT014" },
  { name: "Modern Infra Builders", id: "CONT015" },
];

const scrollStatuses: ScrollStatus[] = [
  "Vetting-Complete",
  "Pending",
  "Vetting-Defective",
  "Pending Clarification",
  "Passed by Accounts",
  "Partly Adjusted/Paid",
  "Adjusted/Paid",
];

// Simple deterministic pseudo-random number generator (seeded)
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function weightedPick<T>(items: T[], weights: number[], rng: () => number): T {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

function pickRandom<T>(items: T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length)];
}

function randomInt(min: number, max: number, rng: () => number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function formatDate(daysAgo: number, baseDate: Date): string {
  const d = new Date(baseDate);
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split("T")[0];
}

function generateAgingForStatus(status: JMSStatus, rng: () => number): {
  a1: number; a2: number; qsd: number; invoice: number; a3: number;
} {
  const aging = { a1: 0, a2: 0, qsd: 0, invoice: 0, a3: 0 };
  switch (status) {
    case "Pending with A1":
      aging.a1 = randomInt(1, 21, rng);
      break;
    case "Pending with A2":
      aging.a1 = randomInt(1, 7, rng);
      aging.a2 = randomInt(1, 18, rng);
      break;
    case "Pending with QSD":
      aging.a1 = randomInt(1, 5, rng);
      aging.a2 = randomInt(1, 5, rng);
      aging.qsd = randomInt(1, 20, rng);
      break;
    case "Pending with A3":
      aging.a1 = randomInt(1, 5, rng);
      aging.a2 = randomInt(1, 5, rng);
      aging.qsd = randomInt(1, 5, rng);
      aging.a3 = randomInt(1, 15, rng);
      break;
    case "Pending for Invoice upload":
      aging.a1 = randomInt(1, 3, rng);
      aging.a2 = randomInt(1, 3, rng);
      aging.qsd = randomInt(1, 3, rng);
      aging.a3 = randomInt(1, 3, rng);
      aging.invoice = randomInt(1, 25, rng);
      break;
    case "Released by A3":
      aging.a1 = randomInt(1, 5, rng);
      aging.a2 = randomInt(1, 5, rng);
      aging.qsd = randomInt(1, 5, rng);
      aging.a3 = randomInt(1, 5, rng);
      aging.invoice = randomInt(0, 5, rng);
      break;
    default:
      aging.a1 = randomInt(0, 10, rng);
      aging.a2 = randomInt(0, 10, rng);
      aging.qsd = randomInt(0, 10, rng);
      aging.a3 = randomInt(0, 5, rng);
      aging.invoice = randomInt(0, 5, rng);
  }
  return aging;
}

function generateMockData(): JMSRecord[] {
  const rng = seededRandom(42);
  const baseDate = new Date("2026-03-13");
  const records: JMSRecord[] = [];

  for (let i = 1; i <= 210; i++) {
    const status = weightedPick(statuses, statusWeights, rng);
    const purchasingGroup = pickRandom(purchasingGroups, rng);
    const plant = pickRandom(plants, rng);
    const contractor = pickRandom(contractors, rng);
    const a1 = pickRandom(a1Names, rng);
    const a2 = pickRandom(a2Names, rng);
    const qsd = pickRandom(qsdNames, rng);
    const a3 = pickRandom(a3Names, rng);
    const daysAgo = randomInt(5, 180, rng);
    const netAmount = Math.round(randomInt(50000, 5000000, rng) / 1000) * 1000;
    const invoiceAmount = Math.round(netAmount * (0.85 + rng() * 0.15));
    const aging = generateAgingForStatus(status, rng);
    const scrollSt = status === "Released by A3" || status === "Pending for Invoice upload"
      ? pickRandom(scrollStatuses, rng)
      : "Pending";
    const invoiceNo = (status === "Released by A3" || status === "Pending for Invoice upload")
      ? `INV-2026-${String(i).padStart(5, "0")}`
      : "";
    const scrollNo = (status === "Released by A3" || status === "Pending for Invoice upload")
      ? `SCR-2026-${String(i).padStart(4, "0")}`
      : "";

    records.push({
      id: i,
      sheet_number: `JMS-2026-${String(i).padStart(5, "0")}`,
      net_amount: netAmount,
      status,
      purchasing_group: purchasingGroup,
      plant,
      contractor_name: contractor.name,
      contractor_id: contractor.id,
      a1_name: a1,
      a2_name: a2,
      qsd_name: qsd,
      a3_name: a3,
      a1_jms_aging: aging.a1,
      a2_jms_aging: aging.a2,
      qsd_jms_aging: aging.qsd,
      invoice_aging: aging.invoice,
      a3_jms_aging: aging.a3,
      scroll_number: scrollNo,
      scroll_status: scrollSt,
      invoice_number: invoiceNo,
      invoice_amount: invoiceAmount,
      created_date: formatDate(daysAgo, baseDate),
    });
  }

  return records;
}

export const jmsData: JMSRecord[] = generateMockData();

export const JMS_STATUSES = statuses;
export const JMS_PURCHASING_GROUPS = purchasingGroups;
export const JMS_PLANTS = plants;
export const JMS_A1_NAMES = a1Names;
export const JMS_A2_NAMES = a2Names;
export const JMS_QSD_NAMES = qsdNames;
export const JMS_A3_NAMES = a3Names;
export const JMS_CONTRACTORS = contractors.map((c) => c.name);
export const SCROLL_STATUSES = scrollStatuses;
