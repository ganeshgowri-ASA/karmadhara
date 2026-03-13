"use client";

import { useState, useMemo } from "react";
import { jmsData, JMS_A3_NAMES, JMS_CONTRACTORS, SCROLL_STATUSES } from "@/lib/jms-data";
import {
  applyFilters,
  scrollStatusBreakdown,
  contractorBreakdown,
  sumInvoiceAmount,
  formatCurrency,
  formatNumber,
  scrollStatusColors,
} from "@/lib/jms-utils";
import KPICard from "@/components/jms/KPICard";
import QRPlaceholder from "@/components/jms/QRPlaceholder";
import HorizontalBarChart from "@/components/jms/HorizontalBarChart";

const scrollBarColors: Record<string, string> = {
  "Vetting-Complete": "#16a34a",
  Pending: "#ca8a04",
  "Vetting-Defective": "#dc2626",
  "Pending Clarification": "#ea580c",
  "Passed by Accounts": "#2563eb",
  "Partly Adjusted/Paid": "#0891b2",
  "Adjusted/Paid": "#059669",
};

export default function ScrollStatus() {
  const [filterA3, setFilterA3] = useState<string[]>([]);
  const [filterContractor, setFilterContractor] = useState<string[]>([]);

  // Only show records that have scroll numbers
  const withScroll = useMemo(
    () => jmsData.filter((r) => r.scroll_number !== ""),
    []
  );

  const filtered = useMemo(
    () =>
      applyFilters(withScroll, {
        a3_name: filterA3,
        contractor_name: filterContractor,
      }),
    [filterA3, filterContractor, withScroll]
  );

  const scrollDist = scrollStatusBreakdown(filtered);
  const contractorDist = contractorBreakdown(filtered, "invoice_aging");
  const totalInvoice = sumInvoiceAmount(filtered);

  // Unique A3 names in scroll dataset
  const a3NamesInData = useMemo(
    () => Array.from(new Set(withScroll.map((r) => r.a3_name))).sort(),
    [withScroll]
  );
  const contractorsInData = useMemo(
    () => Array.from(new Set(withScroll.map((r) => r.contractor_name))).sort(),
    [withScroll]
  );

  return (
    <div className="p-3 space-y-3">
      {/* Slicers Row */}
      <div className="flex items-start gap-3 bg-[#f0e8d8] border border-[#C4A265]/30 rounded p-2">
        <div className="flex-1">
          <div className="text-xs font-semibold text-gray-700 mb-1">A3 Name</div>
          <div className="flex flex-wrap gap-1">
            {a3NamesInData.map((n) => (
              <button
                key={n}
                onClick={() =>
                  setFilterA3((prev) =>
                    prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
                  )
                }
                className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                  filterA3.includes(n)
                    ? "bg-[#003399] text-white border-[#003399]"
                    : "bg-white text-gray-700 border-gray-300 hover:border-[#003399]"
                }`}
              >
                {n}
              </button>
            ))}
            {filterA3.length > 0 && (
              <button onClick={() => setFilterA3([])} className="text-xs text-blue-600 hover:underline px-1">
                Clear
              </button>
            )}
          </div>
        </div>
        <div className="flex-1">
          <div className="text-xs font-semibold text-gray-700 mb-1">Contractor</div>
          <div className="flex flex-wrap gap-1">
            {contractorsInData.slice(0, 8).map((c) => (
              <button
                key={c}
                onClick={() =>
                  setFilterContractor((prev) =>
                    prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
                  )
                }
                className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                  filterContractor.includes(c)
                    ? "bg-[#003399] text-white border-[#003399]"
                    : "bg-white text-gray-700 border-gray-300 hover:border-[#003399]"
                }`}
              >
                {c.split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
            {filterContractor.length > 0 && (
              <button onClick={() => setFilterContractor([])} className="text-xs text-blue-600 hover:underline px-1">
                Clear
              </button>
            )}
          </div>
        </div>
        <QRPlaceholder label="Scroll Status" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="Total Scrolls" value={formatNumber(filtered.length)} icon="📜" />
        <KPICard title="Total Invoice Amount" value={formatCurrency(totalInvoice)} subtitle={`₹${formatNumber(totalInvoice)}`} color="#C4A265" icon="💰" />
        <KPICard
          title="Adjusted / Paid"
          value={formatNumber(scrollDist.find((s) => s.scrollStatus === "Adjusted/Paid")?.count || 0)}
          subtitle="Fully settled"
          color="#059669"
          icon="✅"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Scroll Status Summary Table */}
        <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">
            Scroll Status Summary
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Scroll Status</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Invoice Amount</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">%</th>
              </tr>
            </thead>
            <tbody>
              {scrollDist.map((s, i) => (
                <tr key={s.scrollStatus} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-2 py-1">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${scrollStatusColors[s.scrollStatus]}`}>
                      {s.scrollStatus}
                    </span>
                  </td>
                  <td className="px-2 py-1 text-right font-medium">{s.count}</td>
                  <td className="px-2 py-1 text-right font-medium text-[#003399]">
                    {formatCurrency(s.invoiceAmount)}
                  </td>
                  <td className="px-2 py-1 text-right text-gray-500">
                    {filtered.length > 0 ? ((s.count / filtered.length) * 100).toFixed(1) : "0.0"}%
                  </td>
                </tr>
              ))}
              <tr className="bg-[#003399]/5 font-bold border-t border-gray-200">
                <td className="px-2 py-1">Total</td>
                <td className="px-2 py-1 text-right">{filtered.length}</td>
                <td className="px-2 py-1 text-right text-[#003399]">{formatCurrency(totalInvoice)}</td>
                <td className="px-2 py-1 text-right">100%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm">
          <div className="text-xs font-bold text-[#003399] uppercase mb-3">Invoice Amount by Scroll Status</div>
          <HorizontalBarChart
            items={scrollDist.map((s) => ({
              label: s.scrollStatus,
              value: s.invoiceAmount,
              color: scrollBarColors[s.scrollStatus] || "#C4A265",
              subLabel: `${s.count} scrolls`,
            }))}
            valueFormatter={formatCurrency}
          />
        </div>
      </div>

      {/* Contractor Detail Table */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">
          Contractor Scroll Detail
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Contractor</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Scroll Count</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amount</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Invoice Aging (Max)</th>
              </tr>
            </thead>
            <tbody>
              {contractorDist.map((c, i) => (
                <tr key={c.contractor} className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}>
                  <td className="px-2 py-1 font-medium text-[#003399]">{c.contractor}</td>
                  <td className="px-2 py-1 text-right">{c.count}</td>
                  <td className="px-2 py-1 text-right">{formatCurrency(c.netAmount)}</td>
                  <td className="px-2 py-1 text-right">
                    <span className={`px-1.5 py-0.5 rounded ${
                      c.maxAging > 14 ? "bg-red-100 text-red-800" :
                      c.maxAging > 7 ? "bg-yellow-100 text-yellow-800" :
                      "bg-green-100 text-green-800"
                    }`}>
                      {c.maxAging}d
                    </span>
                  </td>
                </tr>
              ))}
              {contractorDist.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-2 py-4 text-center text-gray-400">No scroll records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
