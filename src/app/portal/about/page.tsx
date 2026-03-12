import { appVersion, buildDate, portalName, portalSubtitle } from "@/config/portal-config";

const techStack = [
  { name: "Next.js", version: "14", role: "React framework (App Router)" },
  { name: "React", version: "18", role: "UI library" },
  { name: "TypeScript", version: "5", role: "Type-safe JavaScript" },
  { name: "Tailwind CSS", version: "3", role: "Utility-first styling" },
  { name: "Radix UI", version: "latest", role: "Accessible UI primitives" },
  { name: "Lucide React", version: "latest", role: "Icon library" },
];

const changelog = [
  {
    version: "1.2.0",
    date: "2026-03-12",
    label: "Upcoming — PR #3",
    items: [
      "Version tracking & semantic versioning (CHANGELOG.md, package.json)",
      "Version display in portal footer",
      "This /portal/about info page accessible from Sitemap",
      "Fixed non-responsive buttons across portal pages",
      "Mock behaviors added for previously no-op actions",
    ],
  },
  {
    version: "1.1.0",
    date: "2026-02-28",
    label: "PR #2",
    items: [
      "Centralized portal configuration in portal-config.ts",
      "White-labeling support: company name, logo, colors, contacts",
      "Removed all hard-coded RIL/Reliance branding from source",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-02-14",
    label: "PR #1",
    items: [
      "Initial KarmaDhara Enterprise Portal (Next.js 14, App Router)",
      "SAP-Fiori-inspired shell with primary/secondary navigation",
      "My Home module: Overview, My Approvals, Download Center",
      "My Work module: Health & Safety, 3D Printing, Fiori Launchpad, Incident dashboards",
      "My EHS module: Workitems, IM/MoC/HITRA dashboards, Location Maintenance, LFI",
      "Login page with session-based auth guard",
      "Browser history navigation & full-screen toggle",
      "Emergency contacts modal (shift rotation)",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#003399]">{portalName} — {portalSubtitle}</h1>
        <p className="text-sm text-gray-500 mt-1">Version information, changelog, and tech stack</p>
      </div>

      {/* Version Summary */}
      <section className="bg-white border border-gray-200 rounded shadow-sm p-4">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Current Version</h2>
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <span className="text-gray-500">Application</span>
          <span className="font-medium text-gray-800">{portalName}</span>
          <span className="text-gray-500">Version</span>
          <span className="font-mono font-bold text-[#003399]">v{appVersion}</span>
          <span className="text-gray-500">Build Date</span>
          <span className="font-medium text-gray-800">{buildDate}</span>
          <span className="text-gray-500">Framework</span>
          <span className="font-medium text-gray-800">Next.js 14 (App Router)</span>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-white border border-gray-200 rounded shadow-sm p-4">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Tech Stack</h2>
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-[#003399] text-white">
              <th className="border border-gray-300 px-3 py-1.5 text-left">Library / Tool</th>
              <th className="border border-gray-300 px-3 py-1.5 text-left">Version</th>
              <th className="border border-gray-300 px-3 py-1.5 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {techStack.map((row, i) => (
              <tr key={row.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="border border-gray-300 px-3 py-1.5 font-medium">{row.name}</td>
                <td className="border border-gray-300 px-3 py-1.5 font-mono">{row.version}</td>
                <td className="border border-gray-300 px-3 py-1.5 text-gray-600">{row.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Changelog */}
      <section className="bg-white border border-gray-200 rounded shadow-sm p-4">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Changelog</h2>
        <div className="space-y-6">
          {changelog.map((entry) => (
            <div key={entry.version}>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-mono font-bold text-[#003399] text-sm">v{entry.version}</span>
                <span className="text-xs text-gray-500">{entry.date}</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{entry.label}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-700 pl-2">
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
