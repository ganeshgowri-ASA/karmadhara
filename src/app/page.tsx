import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#003366] flex flex-col items-center justify-center">
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl">
          <span className="text-[#003366] font-bold text-3xl">KD</span>
        </div>
        <h1 className="text-4xl font-bold text-white">KarmaDhara</h1>
        <p className="text-blue-300 text-lg mt-2">Enterprise Portal &amp; Workflow Authorization Platform</p>
      </div>

      <div className="grid grid-cols-3 gap-4 max-w-2xl w-full px-4">
        {[
          { title: "My EHS", href: "/portal/ehs", desc: "Environment, Health & Safety module", icon: "🦺", available: true },
          { title: "HR Portal", href: "#", desc: "Human Resources management", icon: "👥", available: false },
          { title: "Finance", href: "#", desc: "Financial workflows & approvals", icon: "💼", available: false },
          { title: "Operations", href: "#", desc: "Operational planning & tasks", icon: "⚙️", available: false },
          { title: "Procurement", href: "#", desc: "Purchase orders & vendors", icon: "📦", available: false },
          { title: "Reports", href: "#", desc: "Cross-module analytics", icon: "📈", available: false },
        ].map((mod) => (
          mod.available ? (
            <Link
              key={mod.title}
              href={mod.href}
              className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-5 text-left transition-all hover:shadow-lg group"
            >
              <div className="text-3xl mb-3">{mod.icon}</div>
              <div className="font-semibold text-white group-hover:text-blue-200">{mod.title}</div>
              <p className="text-blue-300 text-xs mt-1">{mod.desc}</p>
            </Link>
          ) : (
            <div
              key={mod.title}
              className="bg-white/5 border border-white/10 rounded-xl p-5 text-left opacity-50 cursor-not-allowed"
            >
              <div className="text-3xl mb-3 grayscale">{mod.icon}</div>
              <div className="font-semibold text-gray-300">{mod.title}</div>
              <p className="text-gray-500 text-xs mt-1">{mod.desc}</p>
            </div>
          )
        ))}
      </div>

      <div className="mt-10 text-blue-400 text-xs">
        KarmaDhara v1.0 · SAP-style Enterprise Intranet Platform
      </div>
    </div>
  );
}
