"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useAuthStore } from "@/stores/useAuthStore"

export function SignupForm() {
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)
  
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      businessName: formData.get("businessName"),
      businessUrl: formData.get("businessUrl"),
      phone: formData.get("phone"),
      password: formData.get("password"),
    }

    try {
      const response = await fetch("http://localhost:5000/api/merchant/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Registration failed")
      }

      // If API returns auto-login token
      if (data.token && data.merchant) {
        setAuth(data.merchant, data.token)
        router.push("/vendor")
      } else {
        // Fallback: direct them to login
        router.push("/login?registered=true")
      }
      
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Merchant Registration</h1>
        <p className="text-sm text-slate-500 mt-2">Join Paytraz to accept and manage payments globally</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="name">
              Full Name
            </label>
            <Input id="name" name="name" type="text" placeholder="John Doe" required />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="email">
              Work Email Address
            </label>
            <Input id="email" name="email" type="email" placeholder="you@company.com" required />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor="businessName">
              Business Name
            </label>
            <Input id="businessName" name="businessName" type="text" placeholder="Acme Corp" required />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor="businessUrl">
              Business URL
            </label>
            <Input id="businessUrl" name="businessUrl" type="url" placeholder="https://acme.com" required />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="phone">
              Phone Number
            </label>
            <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" required />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Input 
                id="password"
                name="password"
                type={showPassword ? "text" : "password"} 
                placeholder="Create a strong password" 
                required 
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <input 
              id="terms"
              type="checkbox" 
              className="mt-1 h-5 w-5 bg-white border-slate-300 rounded text-blue-600 focus:ring-blue-600" 
              required
            />
            <label htmlFor="terms" className="text-sm text-slate-700 leading-tight">
              I agree to the <Link href="/terms" className="text-blue-600 hover:text-blue-500">Merchant Terms of Service</Link>.
            </label>
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Registering...
            </>
          ) : (
            "Create Merchant Account"
          )}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-600">
        Already registered?{" "}
        <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
          Log in
        </Link>
      </p>
    </div>
  )
}
