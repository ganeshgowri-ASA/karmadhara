import { Outlet } from 'react-router-dom'

export default function PortalLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Top Shell Bar */}
      <header className="bg-[#354a5e] text-white flex items-center h-12 px-4 shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-blue-400 flex items-center justify-center font-bold text-white text-sm">
            KD
          </div>
          <span className="font-semibold text-sm tracking-wide">KarmaDhara Portal</span>
        </div>
        <nav className="ml-8 flex gap-1">
          {['Home', 'Tasks', 'Reports', 'Settings'].map((item) => (
            <button
              key={item}
              className="px-3 py-1 rounded text-xs text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
            GG
          </div>
          <span className="text-xs text-gray-300">Ganesh Gowri</span>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
