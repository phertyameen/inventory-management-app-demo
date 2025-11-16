"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import EmployeeSidebar from "@/components/employee-sidebar"
import DriverCard from "@/components/driver-card"
import { Search, LogOut } from "lucide-react"

export default function EmployeeDashboard() {
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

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
    {
      id: 3,
      name: "Fatima Ahmed",
      employeeId: "EMP003",
      vehicleNumber: "AKK-2024-003",
      vehicleModel: "Nissan Navara 2019",
      location: "Pipeline Route 1",
      status: "active",
      image: "/nissan-vehicle.jpg",
    },
    {
      id: 4,
      name: "Omar Abdullah",
      employeeId: "EMP004",
      vehicleNumber: "AKK-2024-004",
      vehicleModel: "Isuzu D-Max 2018",
      location: "Pipeline Route 3",
      status: "dilapidated",
      image: "/isuzu-truck.jpg",
    },
  ]

  const filteredDrivers = mockDrivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(search.toLowerCase()) ||
      driver.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      driver.vehicleNumber.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || driver.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    totalDrivers: mockDrivers.length,
    activeVehicles: mockDrivers.filter((d) => d.status === "active").length,
    inactiveVehicles: mockDrivers.filter((d) => d.status === "inactive").length,
    dilapidatedVehicles: mockDrivers.filter((d) => d.status === "dilapidated").length,
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!user) return null

  return (
    <div className="flex h-screen bg-background">
      <EmployeeSidebar />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-border sticky top-0 z-10">
          <div className="flex items-center justify-between p-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Employee Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage and view driver & vehicle information</p>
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
            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-blue-900">{stats.totalDrivers}</p>
                  <p className="text-muted-foreground text-sm mt-1">Total Drivers</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-green-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-green-600">{stats.activeVehicles}</p>
                  <p className="text-muted-foreground text-sm mt-1">Active Vehicles</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-yellow-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-yellow-500">{stats.inactiveVehicles}</p>
                  <p className="text-muted-foreground text-sm mt-1">Inactive Vehicles</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-red-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-red-600">{stats.dilapidatedVehicles}</p>
                  <p className="text-muted-foreground text-sm mt-1">Dilapidated</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Search Drivers & Vehicles</CardTitle>
              <CardDescription>Find drivers by name, ID, or vehicle number</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, employee ID, or vehicle number..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {["all", "active", "inactive", "dilapidated"].map((status) => (
                  <Button
                    key={status}
                    variant={statusFilter === status ? "default" : "outline"}
                    onClick={() => setStatusFilter(status)}
                    className={statusFilter === status ? "bg-blue-900 text-white" : ""}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Drivers Grid */}
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Drivers & Vehicles ({filteredDrivers.length})
            </h2>
            {filteredDrivers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDrivers.map((driver) => (
                  <DriverCard key={driver.id} driver={driver} role="employee" />
                ))}
              </div>
            ) : (
              <Card className="bg-white">
                <CardContent className="pt-6">
                  <p className="text-center text-muted-foreground py-8">No drivers found matching your criteria</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
