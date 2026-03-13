// JMS Tracker - DAX-equivalent utility functions (TypeScript)
import { JMSRecord, JMSStatus, PurchasingGroup, ScrollStatus } from "./jms-data";

export interface JMSFilters {
  purchasing_group?: string[];
  plant?: string[];
  status?: string[];
  contractor_name?: string[];
  a1_name?: string[];
  a2_name?: string[];
  qsd_name?: string[];
  a3_name?: string[];
}

// Apply cross-filters to the dataset
export function applyFilters(data: JMSRecord[], filters: JMSFilters): JMSRecord[] {
  return data.filter((row) => {
    if (filters.purchasing_group?.length && !filters.purchasing_group.includes(row.purchasing_group)) return false;
    if (filters.plant?.length && !filters.plant.includes(row.plant)) return false;
    if (filters.status?.length && !filters.status.includes(row.status)) return false;
    if (filters.contractor_name?.length && !filters.contractor_name.includes(row.contractor_name)) return false;
    if (filters.a1_name?.length && !filters.a1_name.includes(row.a1_name)) return false;
    if (filters.a2_name?.length && !filters.a2_name.includes(row.a2_name)) return false;
    if (filters.qsd_name?.length && !filters.qsd_name.includes(row.qsd_name)) return false;
    if (filters.a3_name?.length && !filters.a3_name.includes(row.a3_name)) return false;
    return true;
  });
}

// Count of JMS = total records matching filters
export function countJMS(data: JMSRecord[]): number {
  return data.length;
}

// Sum of Net Amount
export function sumNetAmount(data: JMSRecord[]): number {
  return data.reduce((acc, row) => acc + row.net_amount, 0);
}

// Sum of Invoice Amount
export function sumInvoiceAmount(data: JMSRecord[]): number {
  return data.reduce((acc, row) => acc + row.invoice_amount, 0);
}

// Aging buckets
export function agingBuckets(values: number[]): { lte7: number; between8and14: number; gt14: number } {
  return {
    lte7: values.filter((v) => v <= 7).length,
    between8and14: values.filter((v) => v >= 8 && v <= 14).length,
    gt14: values.filter((v) => v > 14).length,
  };
}

// Status distribution with count and net amount
export function statusDistribution(data: JMSRecord[]): Array<{
  status: JMSStatus;
  count: number;
  netAmount: number;
  percentage: number;
}> {
  const map = new Map<JMSStatus, { count: number; netAmount: number }>();
  data.forEach((row) => {
    const existing = map.get(row.status) || { count: 0, netAmount: 0 };
    map.set(row.status, {
      count: existing.count + 1,
      netAmount: existing.netAmount + row.net_amount,
    });
  });
  const total = data.length;
  return Array.from(map.entries())
    .map(([status, val]) => ({
      status,
      count: val.count,
      netAmount: val.netAmount,
      percentage: total > 0 ? (val.count / total) * 100 : 0,
    }))
    .sort((a, b) => b.netAmount - a.netAmount);
}

// Purchasing group breakdown
export function purchasingGroupBreakdown(data: JMSRecord[]): Array<{
  group: PurchasingGroup;
  count: number;
  netAmount: number;
}> {
  const map = new Map<string, { count: number; netAmount: number }>();
  data.forEach((row) => {
    const existing = map.get(row.purchasing_group) || { count: 0, netAmount: 0 };
    map.set(row.purchasing_group, {
      count: existing.count + 1,
      netAmount: existing.netAmount + row.net_amount,
    });
  });
  return Array.from(map.entries())
    .map(([group, val]) => ({ group: group as PurchasingGroup, ...val }))
    .sort((a, b) => b.netAmount - a.netAmount);
}

// Plant breakdown
export function plantBreakdown(data: JMSRecord[]): Array<{
  plant: string; count: number; netAmount: number;
}> {
  const map = new Map<string, { count: number; netAmount: number }>();
  data.forEach((row) => {
    const existing = map.get(row.plant) || { count: 0, netAmount: 0 };
    map.set(row.plant, {
      count: existing.count + 1,
      netAmount: existing.netAmount + row.net_amount,
    });
  });
  return Array.from(map.entries())
    .map(([plant, val]) => ({ plant, ...val }))
    .sort((a, b) => b.netAmount - a.netAmount);
}

// Contractor breakdown with max aging
export function contractorBreakdown(data: JMSRecord[], agingField: keyof JMSRecord = "a1_jms_aging"): Array<{
  contractor: string;
  count: number;
  netAmount: number;
  maxAging: number;
}> {
  const map = new Map<string, { count: number; netAmount: number; maxAging: number }>();
  data.forEach((row) => {
    const existing = map.get(row.contractor_name) || { count: 0, netAmount: 0, maxAging: 0 };
    const aging = row[agingField] as number;
    map.set(row.contractor_name, {
      count: existing.count + 1,
      netAmount: existing.netAmount + row.net_amount,
      maxAging: Math.max(existing.maxAging, aging),
    });
  });
  return Array.from(map.entries())
    .map(([contractor, val]) => ({ contractor, ...val }))
    .sort((a, b) => b.netAmount - a.netAmount);
}

// Approver breakdown (A1/A2/QSD)
export interface ApproverSummary {
  name: string;
  count: number;
  netAmount: number;
  lte7: number;
  between8and14: number;
  gt14: number;
  maxAging: number;
}

export function approverBreakdown(
  data: JMSRecord[],
  nameField: keyof JMSRecord,
  agingField: keyof JMSRecord
): ApproverSummary[] {
  const map = new Map<string, { count: number; netAmount: number; agings: number[] }>();
  data.forEach((row) => {
    const name = row[nameField] as string;
    const aging = row[agingField] as number;
    const existing = map.get(name) || { count: 0, netAmount: 0, agings: [] };
    existing.count += 1;
    existing.netAmount += row.net_amount;
    existing.agings.push(aging);
    map.set(name, existing);
  });
  return Array.from(map.entries())
    .map(([name, val]) => {
      const buckets = agingBuckets(val.agings);
      return {
        name,
        count: val.count,
        netAmount: val.netAmount,
        lte7: buckets.lte7,
        between8and14: buckets.between8and14,
        gt14: buckets.gt14,
        maxAging: Math.max(...val.agings),
      };
    })
    .sort((a, b) => b.count - a.count);
}

// Scroll status breakdown
export function scrollStatusBreakdown(data: JMSRecord[]): Array<{
  scrollStatus: ScrollStatus;
  count: number;
  invoiceAmount: number;
}> {
  const map = new Map<string, { count: number; invoiceAmount: number }>();
  data.forEach((row) => {
    const existing = map.get(row.scroll_status) || { count: 0, invoiceAmount: 0 };
    map.set(row.scroll_status, {
      count: existing.count + 1,
      invoiceAmount: existing.invoiceAmount + row.invoice_amount,
    });
  });
  return Array.from(map.entries())
    .map(([scrollStatus, val]) => ({ scrollStatus: scrollStatus as ScrollStatus, ...val }))
    .sort((a, b) => b.count - a.count);
}

// Status x Purchasing Group matrix
export function statusPurchasingGroupMatrix(data: JMSRecord[]): Map<string, Map<string, number>> {
  const matrix = new Map<string, Map<string, number>>();
  data.forEach((row) => {
    if (!matrix.has(row.status)) matrix.set(row.status, new Map());
    const statusMap = matrix.get(row.status)!;
    statusMap.set(row.purchasing_group, (statusMap.get(row.purchasing_group) || 0) + 1);
  });
  return matrix;
}

// Format currency (Indian format)
export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)} K`;
  return `₹${amount.toFixed(0)}`;
}

// Format large number with commas
export function formatNumber(n: number): string {
  return n.toLocaleString("en-IN");
}

// Get aging color class
export function agingColor(days: number): string {
  if (days <= 7) return "text-green-600";
  if (days <= 14) return "text-yellow-600";
  return "text-red-600";
}

// Get aging badge class
export function agingBadge(days: number): string {
  if (days <= 7) return "bg-green-100 text-green-800";
  if (days <= 14) return "bg-yellow-100 text-yellow-800";
  return "bg-red-100 text-red-800";
}

// Status color mapping
export const statusColors: Record<string, string> = {
  "Released by A3": "bg-green-100 text-green-800",
  "Rejected by A1": "bg-red-100 text-red-800",
  "Pending with QSD": "bg-purple-100 text-purple-800",
  "Pending with A3": "bg-orange-100 text-orange-800",
  "Pending with A2": "bg-yellow-100 text-yellow-800",
  "Pending with A1": "bg-blue-100 text-blue-800",
  "Pending for Invoice upload": "bg-teal-100 text-teal-800",
  "JMS Deleted": "bg-gray-100 text-gray-600",
  Draft: "bg-slate-100 text-slate-600",
};

export const statusBarColors: Record<string, string> = {
  "Released by A3": "#16a34a",
  "Rejected by A1": "#dc2626",
  "Pending with QSD": "#7c3aed",
  "Pending with A3": "#ea580c",
  "Pending with A2": "#ca8a04",
  "Pending with A1": "#2563eb",
  "Pending for Invoice upload": "#0891b2",
  "JMS Deleted": "#6b7280",
  Draft: "#64748b",
};

export const scrollStatusColors: Record<string, string> = {
  "Vetting-Complete": "bg-green-100 text-green-800",
  Pending: "bg-yellow-100 text-yellow-800",
  "Vetting-Defective": "bg-red-100 text-red-800",
  "Pending Clarification": "bg-orange-100 text-orange-800",
  "Passed by Accounts": "bg-blue-100 text-blue-800",
  "Partly Adjusted/Paid": "bg-teal-100 text-teal-800",
  "Adjusted/Paid": "bg-emerald-100 text-emerald-800",
};
