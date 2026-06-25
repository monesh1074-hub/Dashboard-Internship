import { Bell, Search } from 'lucide-react'
import { SidebarToggle } from './Sidebar'

export default function Header({ onMenuOpen }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-100 bg-white/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <SidebarToggle onOpen={onMenuOpen} />
        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">Analytics Dashboard</h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome back — here&apos;s what&apos;s happening today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Quick search..."
            className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-brand-600 focus:bg-white focus:ring-2 focus:ring-brand-100"
          />
        </div>
        <button
          type="button"
          className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white sm:flex">
          M
        </div>
      </div>
    </header>
  )
}
