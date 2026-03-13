"use client";

import { useState, useMemo } from "react";
import {
  jmsData,
  JMS_STATUSES,
  JMS_PURCHASING_GROUPS,
  JMS_PLANTS,
  JMS_CONTRACTORS,
} from "@/lib/jms-data";
import {
  applyFilters,
  countJMS,
  sumNetAmount,
  statusDistribution,
  contractorBreakdown,
  formatCurrency,
  formatNumber,
  statusColors,
  statusBarColors,
} from "@/lib/jms-utils";
import JMSSlicer from "@/components/jms/JMSSlicer";
import KPICard from "@/components/jms/KPICard";
import HorizontalBarChart from "@/components/jms/HorizontalBarChart";

export default function JMSDashboard() {
  const [filterPG, setFilterPG] = useState<string[]>([]);
  const [filterPlant, setFilterPlant] = useState<string[]>([]);
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [filterContractor, setFilterContractor] = useState<string[]>([]);
  const [sortField, setSortField] = useState<string>("sheet_number");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const filtered = useMemo(
    () =>
      applyFilters(jmsData, {
        purchasing_group: filterPG,
        plant: filterPlant,
        status: filterStatus,
        contractor_name: filterContractor,
      }),
    [filterPG, filterPlant, filterStatus, filterContractor]
  );

  const totalCount = countJMS(filtered);
  const totalAmount = sumNetAmount(filtered);
  const statusDist = statusDistribution(filtered);
  const contractorDist = contractorBreakdown(filtered);

  // Sorting for bottom table
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = (a as unknown as Record<string, unknown>)[sortField];
      const bv = (b as unknown as Record<string, unknown>)[sortField];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [filtered, sortField, sortDir]);

  const pageData = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);

  const handleSort = (field: string) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
    setPage(1);
  };

  const Th = ({ field, label }: { field: string; label: string }) => (
    <th
      onClick={() => handleSort(field)}
      className="px-2 py-1.5 text-left text-xs font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 whitespace-nowrap select-none"
    >
      {label} {sortField === field ? (sortDir === "asc" ? "▲" : "▼") : ""}
    </th>
  );

  return (
    <div className="flex h-full">
      {/* Left Sidebar - Slicers */}
      <div className="w-44 shrink-0 bg-[#f0e8d8] border-r border-[#C4A265]/30 p-2 space-y-2 overflow-y-auto">
        <div className="text-xs font-bold text-[#003399] uppercase tracking-wide mb-2 border-b border-[#C4A265]/40 pb-1">
          Filters
        </div>
        <JMSSlicer
          label="Purchasing Group"
          options={JMS_PURCHASING_GROUPS}
          selected={filterPG}
          onChange={(v) => { setFilterPG(v); setPage(1); }}
        />
        <JMSSlicer
          label="Plant"
          options={JMS_PLANTS}
          selected={filterPlant}
          onChange={(v) => { setFilterPlant(v); setPage(1); }}
        />
        <JMSSlicer
          label="Status"
          options={JMS_STATUSES}
          selected={filterStatus}
          onChange={(v) => { setFilterStatus(v); setPage(1); }}
        />
        <JMSSlicer
          label="Contractor"
          options={JMS_CONTRACTORS}
          selected={filterContractor}
          onChange={(v) => { setFilterContractor(v); setPage(1); }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-3 space-y-3">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3">
          <KPICard
            title="Total JMS Count"
            value={formatNumber(totalCount)}
            subtitle={`of ${jmsData.length} total sheets`}
            icon="📋"
          />
          <KPICard
            title="Total Net Amount"
            value={formatCurrency(totalAmount)}
            subtitle={`₹${formatNumber(totalAmount)}`}
            color="#C4A265"
            icon="💰"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Bar Chart - Net Amount by Status */}
          <div className="bg-white rounded border border-gray-200 p-3 shadow-sm">
            <div className="text-xs font-bold text-[#003399] uppercase mb-3 border-b border-gray-100 pb-1">
              Net Amount by Status
            </div>
            <HorizontalBarChart
              items={statusDist.map((s) => ({
                label: s.status,
                value: s.netAmount,
                color: statusBarColors[s.status],
                subLabel: `${s.count} sheets`,
              }))}
              valueFormatter={formatCurrency}
            />
          </div>

          {/* Status Summary Table */}
          <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">
              Status Summary
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Status</th>
                  <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
                  <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amount</th>
                </tr>
              </thead>
              <tbody>
                {statusDist.map((s, i) => (
                  <tr key={s.status} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-2 py-1">
                      <span className={`px-1.5 py-0.5 rounded text-xs ${statusColors[s.status]}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-2 py-1 text-right font-medium">{s.count}</td>
                    <td className="px-2 py-1 text-right font-medium text-[#003399]">
                      {formatCurrency(s.netAmount)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#003399]/5 font-bold border-t border-gray-200">
                  <td className="px-2 py-1">Total</td>
                  <td className="px-2 py-1 text-right">{totalCount}</td>
                  <td className="px-2 py-1 text-right text-[#003399]">{formatCurrency(totalAmount)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Contractor Breakdown */}
        <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">
            Contractor Breakdown (Top 10)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Contractor</th>
                  <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
                  <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amount</th>
                  <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Max Aging</th>
                </tr>
              </thead>
              <tbody>
                {contractorDist.slice(0, 10).map((c, i) => (
                  <tr key={c.contractor} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-2 py-1 font-medium text-[#003399]">{c.contractor}</td>
                    <td className="px-2 py-1 text-right">{c.count}</td>
                    <td className="px-2 py-1 text-right">{formatCurrency(c.netAmount)}</td>
                    <td className="px-2 py-1 text-right">
                      <span className={`px-1.5 py-0.5 rounded text-xs ${
                        c.maxAging <= 7 ? "bg-green-100 text-green-800" :
                        c.maxAging <= 14 ? "bg-yellow-100 text-yellow-800" :
                        "bg-red-100 text-red-800"
                      }`}>
                        {c.maxAging}d
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Table */}
        <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase flex items-center justify-between">
            <span>Sheet Details ({totalCount} records)</span>
            <span className="font-normal text-blue-200">Page {page} of {totalPages}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <Th field="sheet_number" label="Sheet No." />
                  <Th field="status" label="Status" />
                  <Th field="purchasing_group" label="PG" />
                  <Th field="plant" label="Plant" />
                  <Th field="contractor_name" label="Contractor" />
                  <Th field="net_amount" label="Net Amount" />
                  <Th field="a1_jms_aging" label="A1 Aging" />
                  <Th field="a2_jms_aging" label="A2 Aging" />
                  <Th field="qsd_jms_aging" label="QSD Aging" />
                  <Th field="a3_jms_aging" label="A3 Aging" />
                  <Th field="invoice_aging" label="Inv. Aging" />
                </tr>
              </thead>
              <tbody>
                {pageData.map((row, i) => (
                  <tr key={row.id} className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}>
                    <td className="px-2 py-1 font-medium text-[#003399] whitespace-nowrap">{row.sheet_number}</td>
                    <td className="px-2 py-1">
                      <span className={`px-1 py-0.5 rounded text-xs whitespace-nowrap ${statusColors[row.status]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-2 py-1">{row.purchasing_group}</td>
                    <td className="px-2 py-1">{row.plant}</td>
                    <td className="px-2 py-1 truncate max-w-32" title={row.contractor_name}>{row.contractor_name}</td>
                    <td className="px-2 py-1 text-right font-medium">{formatCurrency(row.net_amount)}</td>
                    <td className="px-2 py-1 text-center">
                      <span className={`px-1 py-0.5 rounded text-xs ${row.a1_jms_aging > 14 ? "bg-red-100 text-red-700" : row.a1_jms_aging > 7 ? "bg-yellow-100 text-yellow-700" : "text-gray-600"}`}>
                        {row.a1_jms_aging}d
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className={`px-1 py-0.5 rounded text-xs ${row.a2_jms_aging > 14 ? "bg-red-100 text-red-700" : row.a2_jms_aging > 7 ? "bg-yellow-100 text-yellow-700" : "text-gray-600"}`}>
                        {row.a2_jms_aging}d
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className={`px-1 py-0.5 rounded text-xs ${row.qsd_jms_aging > 14 ? "bg-red-100 text-red-700" : row.qsd_jms_aging > 7 ? "bg-yellow-100 text-yellow-700" : "text-gray-600"}`}>
                        {row.qsd_jms_aging}d
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className={`px-1 py-0.5 rounded text-xs ${row.a3_jms_aging > 14 ? "bg-red-100 text-red-700" : row.a3_jms_aging > 7 ? "bg-yellow-100 text-yellow-700" : "text-gray-600"}`}>
                        {row.a3_jms_aging}d
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className={`px-1 py-0.5 rounded text-xs ${row.invoice_aging > 14 ? "bg-red-100 text-red-700" : row.invoice_aging > 7 ? "bg-yellow-100 text-yellow-700" : "text-gray-600"}`}>
                        {row.invoice_aging}d
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200 bg-gray-50">
            <span className="text-xs text-gray-500">
              Showing {Math.min((page - 1) * PAGE_SIZE + 1, totalCount)}–{Math.min(page * PAGE_SIZE, totalCount)} of {totalCount}
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100"
              >
                ‹ Prev
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-2 py-0.5 text-xs border rounded ${p === page ? "bg-[#003399] text-white border-[#003399]" : "border-gray-300 hover:bg-gray-100"}`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100"
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
