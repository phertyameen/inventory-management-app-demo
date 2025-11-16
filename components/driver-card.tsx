import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Edit, Trash2 } from "lucide-react"

interface Driver {
  id: number
  name: string
  employeeId: string
  vehicleNumber: string
  vehicleModel: string
  location: string
  status: "active" | "inactive" | "dilapidated"
  image: string
}

interface DriverCardProps {
  driver: Driver
  role: "admin" | "employee"
}

const statusConfig = {
  active: { color: "bg-green-100 text-green-900", label: "Active" },
  inactive: { color: "bg-yellow-100 text-yellow-900", label: "Inactive" },
  dilapidated: { color: "bg-red-100 text-red-900", label: "Dilapidated" },
}

export default function DriverCard({ driver, role }: DriverCardProps) {
  const status = statusConfig[driver.status]

  return (
    <Card className="bg-white overflow-hidden hover:shadow-lg transition">
      <div className="h-40 bg-gray-200 relative">
        <img src={driver.image || "/placeholder.svg"} alt={driver.name} className="w-full h-full object-cover" />
        <Badge className={`absolute top-3 right-3 ${status.color}`}>{status.label}</Badge>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground">{driver.name}</h3>
          <p className="text-sm text-muted-foreground">{driver.employeeId}</p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="flex justify-between">
            <span className="text-muted-foreground">Vehicle:</span>
            <span className="font-medium">{driver.vehicleNumber}</span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted-foreground">Model:</span>
            <span className="font-medium text-xs">{driver.vehicleModel}</span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted-foreground">Location:</span>
            <span className="font-medium text-xs">{driver.location}</span>
          </p>
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1 gap-1 bg-transparent">
            <Eye className="w-4 h-4" />
            View
          </Button>
          {role === "admin" && (
            <>
              <Button variant="outline" size="sm" className="flex-1 gap-1 bg-transparent">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
