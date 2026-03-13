"use client";

import { useState, useMemo } from "react";
import { jmsData } from "@/lib/jms-data";
import {
  applyFilters,
  countJMS,
  sumNetAmount,
  sumInvoiceAmount,
  agingBuckets,
  approverBreakdown,
  contractorBreakdown,
  formatCurrency,
  formatNumber,
} from "@/lib/jms-utils";
import GaugeChart from "@/components/jms/GaugeChart";
import KPICard from "@/components/jms/KPICard";
import QRPlaceholder from "@/components/jms/QRPlaceholder";

export default function InvoiceReport() {
  const [filterA3, setFilterA3] = useState("");

  // Invoice report focuses on sheets pending invoice upload or with invoices
  const invoicePending = useMemo(
    () => applyFilters(jmsData, { status: ["Pending for Invoice upload"] }),
    []
  );

  const filtered = useMemo(
    () => filterA3 ? invoicePending.filter((r) => r.a3_name === filterA3) : invoicePending,
    [filterA3, invoicePending]
  );

  const a3Names = useMemo(() => Array.from(new Set(invoicePending.map((r) => r.a3_name))).sort(), [invoicePending]);
  const totalCount = countJMS(filtered);
  const totalAmount = sumNetAmount(filtered);
  const totalInvoice = sumInvoiceAmount(filtered);
  const agings = filtered.map((r) => r.invoice_aging);
  const buckets = agingBuckets(agings);

  const a3Summary = approverBreakdown(filtered, "a3_name", "invoice_aging");
  const contractorSummary = contractorBreakdown(filtered, "invoice_aging");

  return (
    <div className="p-3 space-y-3">
      {/* Filter bar */}
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded p-2">
        <span className="text-xs font-semibold text-gray-600">A3 Name:</span>
        <select
          value={filterA3}
          onChange={(e) => setFilterA3(e.target.value)}
          className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
        >
          <option value="">All A3 Officers</option>
          {a3Names.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <span className="text-xs text-gray-400 ml-auto">Showing: Pending for Invoice Upload</span>
        <QRPlaceholder label="Invoice Report" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-3">
        <KPICard title="JMS Pending Invoice" value={formatNumber(totalCount)} icon="📋" />
        <KPICard title="Total Net Amount" value={formatCurrency(totalAmount)} subtitle={`₹${formatNumber(totalAmount)}`} color="#C4A265" icon="💰" />
        <KPICard title="Total Invoice Amount" value={formatCurrency(totalInvoice)} subtitle="Submitted invoices" color="#0891b2" icon="🧾" />
      </div>

      {/* Gauge Charts */}
      <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
        <div className="text-xs font-bold text-[#003399] uppercase mb-4 border-b border-gray-100 pb-1">
          Invoice Upload Aging Distribution
        </div>
        <div className="flex items-center justify-around">
          <GaugeChart value={buckets.lte7} max={totalCount} label="≤7 Days" color="#16a34a" size={180} />
          <GaugeChart value={buckets.between8and14} max={totalCount} label="8–14 Days" color="#ca8a04" size={180} />
          <GaugeChart value={buckets.gt14} max={totalCount} label=">14 Days" color="#dc2626" size={180} />
        </div>
        <div className="flex justify-center gap-8 mt-2 text-xs text-gray-500">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-200 inline-block" />On Track (≤7d)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-200 inline-block" />Watch (8–14d)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-200 inline-block" />Overdue (&gt;14d)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* A3 Name Table */}
        <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">A3 Officer Invoice Aging</div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-2 py-1.5 text-left font-semibold text-gray-600">A3 Name</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amt</th>
                <th className="px-2 py-1.5 text-right font-semibold text-green-700">≤7d</th>
                <th className="px-2 py-1.5 text-right font-semibold text-yellow-700">8-14d</th>
                <th className="px-2 py-1.5 text-right font-semibold text-red-700">&gt;14d</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Max Age</th>
              </tr>
            </thead>
            <tbody>
              {a3Summary.map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-2 py-1 font-medium text-[#003399]">{row.name}</td>
                  <td className="px-2 py-1 text-right">{row.count}</td>
                  <td className="px-2 py-1 text-right">{formatCurrency(row.netAmount)}</td>
                  <td className="px-2 py-1 text-right"><span className="bg-green-100 text-green-800 px-1 py-0.5 rounded">{row.lte7}</span></td>
                  <td className="px-2 py-1 text-right"><span className="bg-yellow-100 text-yellow-800 px-1 py-0.5 rounded">{row.between8and14}</span></td>
                  <td className="px-2 py-1 text-right"><span className="bg-red-100 text-red-800 px-1 py-0.5 rounded">{row.gt14}</span></td>
                  <td className="px-2 py-1 text-right">
                    <span className={`px-1 py-0.5 rounded ${row.maxAging > 14 ? "bg-red-100 text-red-800" : row.maxAging > 7 ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}>
                      {row.maxAging}d
                    </span>
                  </td>
                </tr>
              ))}
              {a3Summary.length === 0 && (
                <tr><td colSpan={7} className="px-2 py-4 text-center text-gray-400">No pending invoice records</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Contractor Table */}
        <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">Contractor Invoice Aging</div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Contractor</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amt</th>
                <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Max Aging</th>
              </tr>
            </thead>
            <tbody>
              {contractorSummary.map((c, i) => (
                <tr key={c.contractor} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-2 py-1 font-medium text-[#003399] truncate max-w-36" title={c.contractor}>{c.contractor}</td>
                  <td className="px-2 py-1 text-right">{c.count}</td>
                  <td className="px-2 py-1 text-right">{formatCurrency(c.netAmount)}</td>
                  <td className="px-2 py-1 text-right">
                    <span className={`px-1 py-0.5 rounded ${c.maxAging > 14 ? "bg-red-100 text-red-800" : c.maxAging > 7 ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}>
                      {c.maxAging}d
                    </span>
                  </td>
                </tr>
              ))}
              {contractorSummary.length === 0 && (
                <tr><td colSpan={4} className="px-2 py-4 text-center text-gray-400">No pending invoice records</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
