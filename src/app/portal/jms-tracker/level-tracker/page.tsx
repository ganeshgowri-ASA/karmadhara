"use client";

import { useState, useMemo } from "react";
import { jmsData, JMS_STATUSES, JMS_PURCHASING_GROUPS, JMS_PLANTS } from "@/lib/jms-data";
import {
  applyFilters,
  approverBreakdown,
  statusDistribution,
  purchasingGroupBreakdown,
  formatCurrency,
  statusColors,
  statusBarColors,
} from "@/lib/jms-utils";
import HorizontalBarChart from "@/components/jms/HorizontalBarChart";

const LEGEND = [
  { label: "≤7 days", color: "bg-green-200 text-green-800" },
  { label: "8–14 days", color: "bg-yellow-200 text-yellow-800" },
  { label: ">14 days", color: "bg-red-200 text-red-800" },
];

function ApproverTable({
  title,
  data,
}: {
  title: string;
  data: ReturnType<typeof approverBreakdown>;
}) {
  return (
    <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">{title}</div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Name</th>
            <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Count</th>
            <th className="px-2 py-1.5 text-right font-semibold text-gray-600">Net Amount</th>
            <th className="px-2 py-1.5 text-right font-semibold text-green-700">≤7d</th>
            <th className="px-2 py-1.5 text-right font-semibold text-yellow-700">8-14d</th>
            <th className="px-2 py-1.5 text-right font-semibold text-red-700">&gt;14d</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="px-2 py-1 font-medium text-[#003399]">{row.name}</td>
              <td className="px-2 py-1 text-right">{row.count}</td>
              <td className="px-2 py-1 text-right">{formatCurrency(row.netAmount)}</td>
              <td className="px-2 py-1 text-right">
                <span className="bg-green-100 text-green-800 px-1 py-0.5 rounded">{row.lte7}</span>
              </td>
              <td className="px-2 py-1 text-right">
                <span className="bg-yellow-100 text-yellow-800 px-1 py-0.5 rounded">{row.between8and14}</span>
              </td>
              <td className="px-2 py-1 text-right">
                <span className="bg-red-100 text-red-800 px-1 py-0.5 rounded">{row.gt14}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LevelTracker() {
  const [filterPG, setFilterPG] = useState<string[]>([]);
  const [filterPlant, setFilterPlant] = useState<string[]>([]);

  const filtered = useMemo(
    () => applyFilters(jmsData, { purchasing_group: filterPG, plant: filterPlant }),
    [filterPG, filterPlant]
  );

  const a1Data = approverBreakdown(filtered, "a1_name", "a1_jms_aging");
  const a2Data = approverBreakdown(filtered, "a2_name", "a2_jms_aging");
  const qsdData = approverBreakdown(filtered, "qsd_name", "qsd_jms_aging");
  const statusDist = statusDistribution(filtered);
  const pgDist = purchasingGroupBreakdown(filtered);

  // Status x PG matrix
  const statusPGMatrix = useMemo(() => {
    const pgs = JMS_PURCHASING_GROUPS;
    const statuses = JMS_STATUSES;
    const matrix: Record<string, Record<string, number>> = {};
    statuses.forEach((s) => {
      matrix[s] = {};
      pgs.forEach((pg) => { matrix[s][pg] = 0; });
    });
    filtered.forEach((row) => {
      if (matrix[row.status]) {
        matrix[row.status][row.purchasing_group] = (matrix[row.status][row.purchasing_group] || 0) + 1;
      }
    });
    return { matrix, statuses, pgs };
  }, [filtered]);

  return (
    <div className="p-3 space-y-3">
      {/* Quick Filters */}
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded p-2">
        <span className="text-xs font-semibold text-gray-600">Quick Filter:</span>
        <div className="flex gap-2">
          <select
            className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
            value={filterPG.join(",")}
            onChange={(e) => setFilterPG(e.target.value ? [e.target.value] : [])}
          >
            <option value="">All Purchasing Groups</option>
            {JMS_PURCHASING_GROUPS.map((pg) => <option key={pg} value={pg}>{pg}</option>)}
          </select>
          <select
            className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
            value={filterPlant.join(",")}
            onChange={(e) => setFilterPlant(e.target.value ? [e.target.value] : [])}
          >
            <option value="">All Plants</option>
            {Array.from({ length: 31 }, (_, i) => `${3611 + i}`).map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        {/* Legend */}
        <div className="flex items-center gap-2 ml-auto">
          {LEGEND.map((l) => (
            <span key={l.label} className={`px-2 py-0.5 rounded text-xs ${l.color}`}>{l.label}</span>
          ))}
        </div>
      </div>

      {/* Approver Tables */}
      <div className="grid grid-cols-3 gap-3">
        <ApproverTable title="A1 Approver Summary" data={a1Data} />
        <ApproverTable title="A2 Approver Summary" data={a2Data} />
        <ApproverTable title="QSD Approver Summary" data={qsdData} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Bar Chart by Status */}
        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm">
          <div className="text-xs font-bold text-[#003399] uppercase mb-3">Count by Status</div>
          <HorizontalBarChart
            items={statusDist.map((s) => ({
              label: s.status,
              value: s.count,
              color: statusBarColors[s.status],
              subLabel: `${s.percentage.toFixed(1)}%`,
            }))}
            valueFormatter={(v) => String(v)}
          />
        </div>

        {/* PG Breakdown */}
        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm">
          <div className="text-xs font-bold text-[#003399] uppercase mb-3">Net Amount by Purchasing Group</div>
          <HorizontalBarChart
            items={pgDist.map((pg) => ({
              label: pg.group,
              value: pg.netAmount,
              color: "#C4A265",
              subLabel: `${pg.count} sheets`,
            }))}
            valueFormatter={formatCurrency}
          />
        </div>
      </div>

      {/* Status × Purchasing Group Matrix */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-1.5 uppercase">
          Status × Purchasing Group Matrix
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-2 py-1.5 text-left font-semibold text-gray-600">Status</th>
                {statusPGMatrix.pgs.map((pg) => (
                  <th key={pg} className="px-2 py-1.5 text-center font-semibold text-gray-600">{pg}</th>
                ))}
                <th className="px-2 py-1.5 text-center font-semibold text-[#003399]">Total</th>
              </tr>
            </thead>
            <tbody>
              {statusPGMatrix.statuses.map((status, si) => {
                const row = statusPGMatrix.matrix[status];
                const rowTotal = statusPGMatrix.pgs.reduce((acc, pg) => acc + (row[pg] || 0), 0);
                return (
                  <tr key={status} className={si % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-2 py-1">
                      <span className={`px-1.5 py-0.5 rounded text-xs ${statusColors[status]}`}>{status}</span>
                    </td>
                    {statusPGMatrix.pgs.map((pg) => (
                      <td key={pg} className="px-2 py-1 text-center">
                        {row[pg] > 0 ? (
                          <span className="font-medium text-[#003399]">{row[pg]}</span>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    ))}
                    <td className="px-2 py-1 text-center font-bold text-[#003399]">{rowTotal}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
