"use client";

import { useState, useMemo } from "react";
import {
  jmsData,
  JMS_STATUSES,
  JMS_PURCHASING_GROUPS,
  JMS_PLANTS,
  JMS_A1_NAMES,
  JMS_A2_NAMES,
  JMS_QSD_NAMES,
  JMS_A3_NAMES,
} from "@/lib/jms-data";
import {
  applyFilters,
  approverBreakdown,
  purchasingGroupBreakdown,
  contractorBreakdown,
  formatCurrency,
  statusColors,
  scrollStatusColors,
} from "@/lib/jms-utils";

export default function DetailedView() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPG, setFilterPG] = useState("");
  const [filterA1, setFilterA1] = useState("");
  const [sortField, setSortField] = useState("sheet_number");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 15;

  const filtered = useMemo(() => {
    let data = applyFilters(jmsData, {
      status: filterStatus ? [filterStatus] : [],
      purchasing_group: filterPG ? [filterPG] : [],
      a1_name: filterA1 ? [filterA1] : [],
    });
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (r) =>
          r.sheet_number.toLowerCase().includes(q) ||
          r.contractor_name.toLowerCase().includes(q) ||
          r.a1_name.toLowerCase().includes(q) ||
          r.a2_name.toLowerCase().includes(q) ||
          r.invoice_number.toLowerCase().includes(q)
      );
    }
    return data;
  }, [search, filterStatus, filterPG, filterA1]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortField];
      const bv = (b as Record<string, unknown>)[sortField];
      if (typeof av === "number" && typeof bv === "number")
        return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [filtered, sortField, sortDir]);

  const pageData = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));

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
      {label}{sortField === field ? (sortDir === "asc" ? " ▲" : " ▼") : ""}
    </th>
  );

  // Summaries
  const a1Summary = approverBreakdown(filtered, "a1_name", "a1_jms_aging");
  const a2Summary = approverBreakdown(filtered, "a2_name", "a2_jms_aging");
  const qsdSummary = approverBreakdown(filtered, "qsd_name", "qsd_jms_aging");
  const a3Summary = approverBreakdown(filtered, "a3_name", "a3_jms_aging");
  const pgSummary = purchasingGroupBreakdown(filtered);
  const contSummary = contractorBreakdown(filtered);

  return (
    <div className="p-3 space-y-3">
      {/* Filters Row */}
      <div className="bg-white border border-gray-200 rounded p-2 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Search by sheet no., contractor, approver..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="border border-gray-300 rounded px-3 py-1 text-xs w-72 focus:outline-none focus:border-[#003399]"
        />
        <select
          value={filterStatus}
          onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
          className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
        >
          <option value="">All Statuses</option>
          {JMS_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={filterPG}
          onChange={(e) => { setFilterPG(e.target.value); setPage(1); }}
          className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
        >
          <option value="">All PGs</option>
          {JMS_PURCHASING_GROUPS.map((pg) => <option key={pg} value={pg}>{pg}</option>)}
        </select>
        <select
          value={filterA1}
          onChange={(e) => { setFilterA1(e.target.value); setPage(1); }}
          className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
        >
          <option value="">All A1 Approvers</option>
          {JMS_A1_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <span className="text-xs text-gray-500 ml-auto">{filtered.length} records</span>
        <button
          onClick={() => { setSearch(""); setFilterStatus(""); setFilterPG(""); setFilterA1(""); setPage(1); }}
          className="text-xs text-blue-600 hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-3">
        <MiniSummary title="A1 / A2 Breakdown" rows={[...a1Summary.slice(0,4).map(r => ({ n: r.name, c: r.count, v: r.netAmount })), ...a2Summary.slice(0,4).map(r => ({ n: r.name, c: r.count, v: r.netAmount }))]} />
        <MiniSummary title="QSD / A3 Breakdown" rows={[...qsdSummary.slice(0,4).map(r => ({ n: r.name, c: r.count, v: r.netAmount })), ...a3Summary.slice(0,4).map(r => ({ n: r.name, c: r.count, v: r.netAmount }))]} />
        <MiniSummary title="Purchasing Group Summary" rows={pgSummary.map(r => ({ n: r.group, c: r.count, v: r.netAmount }))} />
      </div>

      {/* Main Data Table */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 flex items-center justify-between">
          <span>All JMS Records — Full Detail</span>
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
                <Th field="net_amount" label="Net Amt" />
                <Th field="a1_name" label="A1" />
                <Th field="a1_jms_aging" label="A1 Age" />
                <Th field="a2_name" label="A2" />
                <Th field="a2_jms_aging" label="A2 Age" />
                <Th field="qsd_name" label="QSD" />
                <Th field="qsd_jms_aging" label="QSD Age" />
                <Th field="a3_name" label="A3" />
                <Th field="a3_jms_aging" label="A3 Age" />
                <Th field="invoice_number" label="Invoice No." />
                <Th field="invoice_amount" label="Inv. Amt" />
                <Th field="invoice_aging" label="Inv. Age" />
                <Th field="scroll_number" label="Scroll No." />
                <Th field="scroll_status" label="Scroll Status" />
                <Th field="created_date" label="Created" />
              </tr>
            </thead>
            <tbody>
              {pageData.map((row, i) => (
                <tr key={row.id} className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}>
                  <td className="px-2 py-1 font-medium text-[#003399] whitespace-nowrap">{row.sheet_number}</td>
                  <td className="px-2 py-1 whitespace-nowrap">
                    <span className={`px-1 py-0.5 rounded text-xs ${statusColors[row.status]}`}>{row.status}</span>
                  </td>
                  <td className="px-2 py-1">{row.purchasing_group}</td>
                  <td className="px-2 py-1">{row.plant}</td>
                  <td className="px-2 py-1 max-w-28 truncate" title={row.contractor_name}>{row.contractor_name}</td>
                  <td className="px-2 py-1 text-right font-medium">{formatCurrency(row.net_amount)}</td>
                  <td className="px-2 py-1 whitespace-nowrap">{row.a1_name}</td>
                  <td className="px-2 py-1 text-center"><AgingBadge v={row.a1_jms_aging} /></td>
                  <td className="px-2 py-1 whitespace-nowrap">{row.a2_name}</td>
                  <td className="px-2 py-1 text-center"><AgingBadge v={row.a2_jms_aging} /></td>
                  <td className="px-2 py-1 whitespace-nowrap">{row.qsd_name}</td>
                  <td className="px-2 py-1 text-center"><AgingBadge v={row.qsd_jms_aging} /></td>
                  <td className="px-2 py-1 whitespace-nowrap">{row.a3_name}</td>
                  <td className="px-2 py-1 text-center"><AgingBadge v={row.a3_jms_aging} /></td>
                  <td className="px-2 py-1 whitespace-nowrap text-gray-500">{row.invoice_number || "-"}</td>
                  <td className="px-2 py-1 text-right">{row.invoice_number ? formatCurrency(row.invoice_amount) : "-"}</td>
                  <td className="px-2 py-1 text-center"><AgingBadge v={row.invoice_aging} /></td>
                  <td className="px-2 py-1 text-gray-500">{row.scroll_number || "-"}</td>
                  <td className="px-2 py-1 whitespace-nowrap">
                    {row.scroll_number ? (
                      <span className={`px-1 py-0.5 rounded text-xs ${scrollStatusColors[row.scroll_status]}`}>{row.scroll_status}</span>
                    ) : "-"}
                  </td>
                  <td className="px-2 py-1 whitespace-nowrap text-gray-500">{row.created_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200 bg-gray-50">
          <span className="text-xs text-gray-500">
            Showing {Math.min((page - 1) * PAGE_SIZE + 1, sorted.length)}–{Math.min(page * PAGE_SIZE, sorted.length)} of {sorted.length}
          </span>
          <div className="flex gap-1">
            <button onClick={() => setPage(1)} disabled={page === 1} className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100">«</button>
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100">‹</button>
            <span className="px-2 py-0.5 text-xs text-gray-600">{page} / {totalPages}</span>
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100">›</button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="px-2 py-0.5 text-xs border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-100">»</button>
          </div>
        </div>
      </div>

      {/* Contractor Summary */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5">Contractor Summary</div>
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
            {contSummary.map((c, i) => (
              <tr key={c.contractor} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="px-2 py-1 font-medium text-[#003399]">{c.contractor}</td>
                <td className="px-2 py-1 text-right">{c.count}</td>
                <td className="px-2 py-1 text-right">{formatCurrency(c.netAmount)}</td>
                <td className="px-2 py-1 text-right"><AgingBadge v={c.maxAging} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AgingBadge({ v }: { v: number }) {
  if (v === 0) return <span className="text-gray-400">0d</span>;
  const cls = v <= 7 ? "bg-green-100 text-green-800" : v <= 14 ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800";
  return <span className={`px-1 py-0.5 rounded text-xs ${cls}`}>{v}d</span>;
}

function MiniSummary({ title, rows }: { title: string; rows: { n: string; c: number; v: number }[] }) {
  return (
    <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5">{title}</div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-2 py-1 text-left font-semibold text-gray-600">Name</th>
            <th className="px-2 py-1 text-right font-semibold text-gray-600">Count</th>
            <th className="px-2 py-1 text-right font-semibold text-gray-600">Net Amt</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 6).map((r, i) => (
            <tr key={r.n + i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-2 py-1 font-medium text-[#003399] truncate max-w-28" title={r.n}>{r.n}</td>
              <td className="px-2 py-1 text-right">{r.c}</td>
              <td className="px-2 py-1 text-right">{formatCurrency(r.v)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
