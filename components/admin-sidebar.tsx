"use client"

import { LayoutDashboard, Users, Truck, Settings } from "lucide-react"
import Link from "next/link"

interface AdminSidebarProps {
  onAddDriver: () => void
  onAddUser: () => void
}

export default function AdminSidebar({ onAddDriver, onAddUser }: AdminSidebarProps) {
  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-purple-900 text-white border-r border-purple-800">
      <div className="p-6 border-b border-purple-800">
        <h1 className="text-xl font-bold">AKK Gas Pipeline</h1>
        <p className="text-sm text-purple-200 mt-1">Admin Portal</p>
      </div>

      <nav className="p-4 space-y-2">
        <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-700 text-white">
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <button
          onClick={onAddDriver}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-700 text-purple-100 transition text-left"
        >
          <Truck className="w-5 h-5" />
          <span>Add Driver</span>
        </button>
        <button
          onClick={onAddUser}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-700 text-purple-100 transition text-left"
        >
          <Users className="w-5 h-5" />
          <span>Add User</span>
        </button>
        <Link
          href="/admin/users"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-700 text-purple-100 transition"
        >
          <Users className="w-5 h-5" />
          <span>Users</span>
        </Link>
        <Link
          href="/admin/vehicles"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-700 text-purple-100 transition"
        >
          <Truck className="w-5 h-5" />
          <span>Vehicles</span>
        </Link>
        <Link
          href="/admin/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-700 text-purple-100 transition"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <div className="p-4 bg-purple-700 rounded-lg">
          <p className="text-sm font-semibold">Administrator</p>
          <p className="text-xs text-purple-200">admin@akk.com</p>
        </div>
      </div>
    </aside>
  )
}
