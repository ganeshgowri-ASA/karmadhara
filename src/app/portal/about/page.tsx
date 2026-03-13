"use client";

import Link from "next/link";

const CHANGELOG = [
  {
    version: "1.3.0",
    date: "2026-03-13",
    label: "JMS Tracker Dashboard",
    color: "bg-green-100 text-green-800 border-green-300",
    changes: [
      "JMS Tracker Dashboard with 8 sub-pages (Dashboard, Level Wise Tracker, Detailed View, A1/A2/QSD/Invoice Reports, Scroll Status)",
      "200+ mock JMS records with realistic distributions across 9 statuses, 6 purchasing groups, 16 plants",
      "Interactive slicers, gauge charts (SVG), horizontal bar charts, KPI cards",
      "DAX-equivalent TypeScript utility functions for filtering, aging buckets, and aggregations",
      "JMS Tracker added to My Work tab navigation",
      "About page with changelog and tech stack",
      "Version tracking in portal footer",
    ],
  },
  {
    version: "1.2.0",
    date: "2026-03-12",
    label: "Fix Non-Responsive Buttons",
    color: "bg-blue-100 text-blue-800 border-blue-300",
    changes: [
      "All buttons and links now have mock behavior with toast feedback",
      "Server Selection, ASK, Options dropdown, form submissions all functional",
      "Health & Safety Report Event, Near Miss, and Safety Observation forms submit with toasts",
      "Emergency Contacts and other modals fully interactive",
    ],
  },
  {
    version: "1.1.0",
    date: "2026-03-12",
    label: "White-Label & Config",
    color: "bg-yellow-100 text-yellow-800 border-yellow-300",
    changes: [
      "Extracted all hardcoded company values into portal-config.ts",
      "Logo URL, company name, abbreviation, colors, contacts all configurable",
      "Emergency contacts sourced from config array",
      "Copyright text auto-updates annually",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-03-12",
    label: "Initial Release",
    color: "bg-gray-100 text-gray-800 border-gray-300",
    changes: [
      "Initial KarmaDhara Enterprise Portal built on Next.js 14 App Router",
      "Three primary tabs: My Home, My Work, My EHS with 15+ sub-pages",
      "Authentication, toast notifications, and portal shell",
      "SAP Fiori Launchpad integration",
      "Full Health & Safety module with incident management",
    ],
  },
];

const TECH_STACK = [
  { category: "Framework", items: ["Next.js 14 (App Router)", "React 18", "TypeScript 5"] },
  { category: "Styling", items: ["Tailwind CSS 3", "Class Variance Authority", "Tailwind Merge"] },
  { category: "Components", items: ["Radix UI (Dialog, Select, Tabs, Tooltip)", "Lucide React Icons"] },
  { category: "Charts", items: ["Custom SVG Gauge Charts", "CSS Horizontal Bar Charts"] },
  { category: "State", items: ["React useState / useMemo / useEffect", "Context API (Toast)"] },
  { category: "Auth", items: ["localStorage-based demo auth", "AuthGuard HOC"] },
  { category: "Data", items: ["Mock data (seeded PRNG, 200+ JMS records)", "TypeScript utility functions"] },
  { category: "Build", items: ["ESLint (Next.js config)", "PostCSS", "Vercel-compatible"] },
];

export default function AboutPage() {
  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#003399] to-[#0044CC] text-white px-4 py-4">
          <h1 className="text-lg font-bold">About KarmaDhara Enterprise Portal</h1>
          <p className="text-blue-200 text-xs mt-1">
            A generic, white-label enterprise portal for EHS, JMS tracking, and workflow management
          </p>
        </div>
        <div className="p-4 grid grid-cols-3 gap-4">
          <InfoBlock label="Current Version" value="v1.3.0" />
          <InfoBlock label="Build Date" value="13 Mar 2026" />
          <InfoBlock label="Framework" value="Next.js 14 (App Router)" />
          <InfoBlock label="License" value="Proprietary" />
          <InfoBlock label="Environment" value="Production" />
          <InfoBlock label="Node" value="≥18.x" />
        </div>
      </div>

      {/* Changelog */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-sm font-bold px-4 py-2 uppercase tracking-wide">
          Changelog
        </div>
        <div className="p-4 space-y-4">
          {CHANGELOG.map((entry) => (
            <div key={entry.version} className="border border-gray-200 rounded overflow-hidden">
              <div className={`flex items-center gap-3 px-3 py-2 border-b ${entry.color} border`}>
                <span className="font-bold text-sm">v{entry.version}</span>
                <span className="text-xs opacity-75">{entry.date}</span>
                <span className="ml-auto text-xs font-semibold">{entry.label}</span>
              </div>
              <ul className="px-4 py-2 space-y-1">
                {entry.changes.map((change, i) => (
                  <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                    <span className="text-[#C4A265] mt-0.5 shrink-0">▸</span>
                    {change}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-sm font-bold px-4 py-2 uppercase tracking-wide">
          Tech Stack
        </div>
        <div className="p-4 grid grid-cols-2 gap-3">
          {TECH_STACK.map((section) => (
            <div key={section.category} className="border border-gray-100 rounded p-3 bg-gray-50">
              <div className="text-xs font-bold text-[#003399] uppercase mb-2">{section.category}</div>
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item} className="text-xs text-gray-700 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4A265] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Build Info */}
      <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#003399] text-white text-sm font-bold px-4 py-2 uppercase tracking-wide">
          Build Information
        </div>
        <div className="p-4 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-semibold text-gray-600 mb-2">Module Inventory</div>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-1 text-gray-500 font-medium">Module</th>
                  <th className="text-right py-1 text-gray-500 font-medium">Since</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["My Home (Overview, Approvals, Downloads)", "v1.0.0"],
                  ["My Work (Health & Safety, 3D Print, Fiori)", "v1.0.0"],
                  ["My EHS (7 sub-modules)", "v1.0.0"],
                  ["White-Label Config System", "v1.1.0"],
                  ["Mock Behavior & Toast System", "v1.2.0"],
                  ["JMS Tracker Dashboard (8 tabs)", "v1.3.0"],
                  ["About Page & Changelog", "v1.3.0"],
                ].map(([mod, ver]) => (
                  <tr key={mod}>
                    <td className="py-1 text-gray-700">{mod}</td>
                    <td className="py-1 text-right">
                      <span className="text-xs px-1.5 py-0.5 rounded bg-blue-50 text-[#003399] font-medium">{ver}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-600 mb-2">Portal Navigation Map</div>
            <div className="space-y-2 text-xs text-gray-600">
              {[
                { tab: "My Home", routes: ["/portal/my-home/overview", "/portal/my-home/approvals", "/portal/my-home/downloads"] },
                { tab: "My Work", routes: ["/portal/my-work/health-safety", "/portal/my-work/3d-printing", "/portal/my-work/incident-ewpl", "/portal/my-work/incident-rp2", "/portal/jms-tracker/dashboard"] },
                { tab: "My EHS", routes: ["/portal/my-ehs/workitems", "/portal/my-ehs/im-dashboard", "/portal/my-ehs/moc-dashboard", "/portal/my-ehs/hitra-dashboard", "...+3 more"] },
              ].map((section) => (
                <div key={section.tab}>
                  <div className="font-semibold text-[#003399] mb-0.5">{section.tab}</div>
                  <div className="pl-2 space-y-0.5">
                    {section.routes.map((r) => (
                      <div key={r} className="text-gray-500 font-mono">{r}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-400 pb-4">
        KarmaDhara Enterprise Portal · v1.3.0 · Built with Next.js 14 &amp; Tailwind CSS ·{" "}
        <Link href="/portal/my-home/overview" className="text-[#003399] hover:underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-gray-500 font-medium">{label}</div>
      <div className="text-sm font-bold text-[#003399]">{value}</div>
    </div>
  );
}
