import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  AlertTriangle,
  ClipboardList,
  Settings,
  Bell,
  ChevronDown,
  Building2,
  Menu,
  X,
  LogOut,
  User,
} from 'lucide-react'

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    to: '/portal',
    end: true,
  },
  {
    label: 'Incident Management',
    icon: AlertTriangle,
    children: [
      { label: 'EWPL Incidents', to: '/portal/work/incident-ewpl' },
      { label: 'RP2 Incidents',  to: '/portal/work/incident-rp2'  },
    ],
  },
  {
    label: 'Work Orders',
    icon: ClipboardList,
    to: '/portal/work/orders',
  },
  {
    label: 'Settings',
    icon: Settings,
    to: '/portal/settings',
  },
]

function NavItem({ item }) {
  const [open, setOpen] = useState(true)

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md
                     text-sm font-medium text-slate-600 hover:bg-corporate-50 hover:text-corporate-700
                     transition-colors duration-150"
        >
          <span className="flex items-center gap-2">
            <item.icon size={16} />
            {item.label}
          </span>
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        {open && (
          <div className="ml-5 mt-1 border-l border-slate-200 pl-3 space-y-0.5">
            {item.children.map(child => (
              <NavLink
                key={child.to}
                to={child.to}
                className={({ isActive }) =>
                  `block px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-corporate-100 text-corporate-800 font-semibold'
                      : 'text-slate-500 hover:bg-corporate-50 hover:text-corporate-700'
                  }`
                }
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
          isActive
            ? 'bg-corporate-100 text-corporate-800 font-semibold'
            : 'text-slate-600 hover:bg-corporate-50 hover:text-corporate-700'
        }`
      }
    >
      <item.icon size={16} />
      {item.label}
    </NavLink>
  )
}

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Nav Bar */}
      <header className="bg-corporate-900 text-white h-14 flex items-center px-4 gap-4 shadow-md z-30 flex-shrink-0">
        <button
          onClick={() => setSidebarOpen(o => !o)}
          className="p-1.5 rounded hover:bg-corporate-800 transition-colors"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="flex items-center gap-2 flex-1">
          <Building2 size={22} className="text-corporate-300" />
          <span className="font-bold text-lg tracking-wide">KarmaDhara</span>
          <span className="hidden sm:block text-corporate-400 text-xs font-normal ml-2">
            Enterprise Portal
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-1.5 rounded hover:bg-corporate-800 transition-colors">
            <Bell size={18} />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-corporate-700">
            <div className="w-8 h-8 rounded-full bg-corporate-600 flex items-center justify-center">
              <User size={14} />
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold leading-none">Admin User</p>
              <p className="text-xs text-corporate-400 leading-none mt-0.5">admin@karmadhara.in</p>
            </div>
          </div>
          <button className="p-1.5 rounded hover:bg-corporate-800 transition-colors ml-1">
            <LogOut size={16} className="text-corporate-400" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`
            bg-white border-r border-slate-200 flex-shrink-0 overflow-y-auto
            transition-all duration-200 z-20
            ${sidebarOpen ? 'w-56' : 'w-0 overflow-hidden'}
          `}
        >
          <nav className="p-3 space-y-0.5 min-w-[224px]">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest px-3 pt-2 pb-1">
              Navigation
            </p>
            {NAV_ITEMS.map(item => (
              <NavItem key={item.label} item={item} />
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
