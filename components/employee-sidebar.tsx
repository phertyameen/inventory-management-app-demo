import { LayoutDashboard, Users, Truck } from "lucide-react"
import Link from "next/link"

export default function EmployeeSidebar() {
  return (
    <aside className="w-64 bg-blue-900 text-white border-r border-blue-800">
      <div className="p-6 border-b border-blue-800">
        <h1 className="text-xl font-bold">AKK Gas Pipeline</h1>
        <p className="text-sm text-blue-200 mt-1">Fleet Management</p>
      </div>

      <nav className="p-4 space-y-2">
        <Link
          href="/employee/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-800 text-white"
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link
          href="/employee/drivers"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800 text-blue-100 transition"
        >
          <Users className="w-5 h-5" />
          <span>Drivers</span>
        </Link>
        <Link
          href="/employee/vehicles"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800 text-blue-100 transition"
        >
          <Truck className="w-5 h-5" />
          <span>Vehicles</span>
        </Link>
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <div className="p-4 bg-blue-800 rounded-lg mb-4">
          <p className="text-sm font-semibold">Employee</p>
          <p className="text-xs text-blue-200">employee@akk.com</p>
        </div>
      </div>
    </aside>
  )
}
