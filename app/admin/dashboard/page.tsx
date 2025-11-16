"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import AdminSidebar from "@/components/admin-sidebar"
import DriverCard from "@/components/driver-card"
import { Plus, LogOut, Users, Truck } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [showAddDriver, setShowAddDriver] = useState(false)
  const [showAddUser, setShowAddUser] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const mockStats = {
    totalUsers: 12,
    totalDrivers: 4,
    totalVehicles: 4,
    activeVehicles: 2,
  }

  const mockUsers = [
    { id: 1, name: "Admin User", email: "admin@akk.com", role: "Admin", status: "Active" },
    { id: 2, name: "John Employee", email: "employee@akk.com", role: "Employee", status: "Active" },
    { id: 3, name: "Jane Doe", email: "jane@akk.com", role: "Employee", status: "Inactive" },
  ]

  const mockDrivers = [
    {
      id: 1,
      name: "Ahmed Hassan",
      employeeId: "EMP001",
      vehicleNumber: "AKK-2024-001",
      vehicleModel: "Toyota Hilux 2020",
      location: "Pipeline Route 1",
      status: "active",
      image: "/toyota-truck.jpg",
    },
    {
      id: 2,
      name: "Mohammed Saleh",
      employeeId: "EMP002",
      vehicleNumber: "AKK-2024-002",
      vehicleModel: "Ford F-150 2021",
      location: "Pipeline Route 2",
      status: "inactive",
      image: "/ford-truck.jpg",
    },
  ]

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar onAddDriver={() => setShowAddDriver(true)} onAddUser={() => setShowAddUser(true)} />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-border sticky top-0 z-10">
          <div className="flex items-center justify-between p-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage drivers, vehicles, and users</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-white border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-blue-900">{mockStats.totalUsers}</p>
                    <p className="text-muted-foreground text-sm mt-1">Total Users</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-200" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-purple-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-purple-600">{mockStats.totalDrivers}</p>
                    <p className="text-muted-foreground text-sm mt-1">Total Drivers</p>
                  </div>
                  <Users className="w-8 h-8 text-purple-200" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-green-600">{mockStats.totalVehicles}</p>
                    <p className="text-muted-foreground text-sm mt-1">Total Vehicles</p>
                  </div>
                  <Truck className="w-8 h-8 text-green-200" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-yellow-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-yellow-500">{mockStats.activeVehicles}</p>
                    <p className="text-muted-foreground text-sm mt-1">Active Vehicles</p>
                  </div>
                  <Truck className="w-8 h-8 text-yellow-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-4">
            <Button onClick={() => setShowAddDriver(true)} className="bg-blue-900 hover:bg-blue-800 text-white gap-2">
              <Plus className="w-4 h-4" />
              Add Driver
            </Button>
            <Button onClick={() => setShowAddUser(true)} variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Add User
            </Button>
          </div>

          {/* User Management */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage employee accounts and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left p-3 font-semibold">Name</th>
                      <th className="text-left p-3 font-semibold">Email</th>
                      <th className="text-left p-3 font-semibold">Role</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-muted">
                        <td className="p-3">{user.name}</td>
                        <td className="p-3">{user.email}</td>
                        <td className="p-3">
                          <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-900">
                            {user.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              user.status === "Active" ? "bg-green-100 text-green-900" : "bg-gray-100 text-gray-900"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recent Drivers */}
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">Recent Drivers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockDrivers.map((driver) => (
                <DriverCard key={driver.id} driver={driver} role="admin" />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Add Driver Modal */}
      {showAddDriver && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="bg-blue-900 text-white">
              <CardTitle>Add New Driver</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input placeholder="Driver name" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Employee ID</label>
                <Input placeholder="EMP001" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Vehicle Number</label>
                <Input placeholder="AKK-2024-001" className="mt-1" />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 bg-blue-900" onClick={() => setShowAddDriver(false)}>
                  Save
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowAddDriver(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="bg-purple-600 text-white">
              <CardTitle>Add New User</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input placeholder="User name" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="user@akk.com" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Role</label>
                <select className="w-full mt-1 px-3 py-2 border border-border rounded-lg">
                  <option>Employee</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 bg-purple-600" onClick={() => setShowAddUser(false)}>
                  Create
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowAddUser(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
