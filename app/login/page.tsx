"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Simulate login - in production, call actual auth API
    if (!email || !password) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    // Demo credentials
    if (email === "admin@akk.com" && password === "admin123") {
      localStorage.setItem("user", JSON.stringify({ role: "admin", email }))
      router.push("/admin/dashboard")
    } else if (email === "employee@akk.com" && password === "emp123") {
      localStorage.setItem("user", JSON.stringify({ role: "employee", email }))
      router.push("/employee/dashboard")
    } else {
      setError("Invalid credentials. Try admin@akk.com/admin123 or employee@akk.com/emp123")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-900 to-purple-600 text-white rounded-t-lg">
          <CardTitle className="text-2xl">AKK Gas Pipeline</CardTitle>
          <CardDescription className="text-blue-100">Driver & Vehicle Inventory System</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}
            <Button type="submit" disabled={loading} className="w-full bg-blue-900 hover:bg-blue-800 text-white">
              {loading ? "Logging in..." : "Sign In"}
            </Button>
          </form>
          <div className="mt-6 p-3 bg-blue-50 rounded text-sm text-foreground">
            <p className="font-semibold mb-2">Demo Credentials:</p>
            <p>
              <strong>Admin:</strong> admin@akk.com / admin123
            </p>
            <p>
              <strong>Employee:</strong> employee@akk.com / emp123
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
