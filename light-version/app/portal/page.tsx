"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, GraduationCap, Lock, User, IdCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function PortalLoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState<"staff" | "student" | null>(null)
  const [matricNumber, setMatricNumber] = useState("")
  const [staffId, setStaffId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (selectedRole === "student") {
      // Demo credentials check for student
      if (matricNumber.toLowerCase() === "demo" && password === "demo") {
        router.push("/portal/dashboard?role=student")
        return
      }
      // Regular validation
      if (!matricNumber || !password) {
        setError("Please enter your matric number and password")
        return
      }
      // For now, show error for non-demo credentials
      setError("Invalid credentials. Try demo/demo for preview.")
    } else if (selectedRole === "staff") {
      // Demo credentials check for staff
      if (staffId.toLowerCase() === "demo" && password === "demo") {
        router.push("/portal/dashboard?role=staff")
        return
      }
      // Regular validation
      if (!staffId || !password) {
        setError("Please enter your staff ID and password")
        return
      }
      // For now, show error for non-demo credentials
      setError("Invalid credentials. Try demo/demo for preview.")
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent/10 translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/3 left-0 w-64 h-64 rounded-full bg-secondary/10 -translate-x-1/2" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground text-primary font-serif font-bold text-lg">
              B
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-primary-foreground leading-tight">BYCOHTECH</p>
              <p className="text-xs text-primary-foreground/70 leading-tight">Portal</p>
            </div>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="font-serif text-4xl font-bold text-primary-foreground leading-tight mb-4 text-balance">
            Access Your Academic Portal
          </h1>
          <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md">
            Check your results, register courses, view your academic profile, and stay connected with everything happening at BSCHT.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            {[
              { label: "View & print your results", icon: "01" },
              { label: "Register for courses online", icon: "02" },
              { label: "Track your academic progress", icon: "03" },
              { label: "Access important notices", icon: "04" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/80 text-secondary-foreground text-xs font-bold">
                  {item.icon}
                </span>
                <span className="text-primary-foreground/90 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-primary-foreground/50 text-xs">&copy; {new Date().getFullYear()} Bayelsa State College of Health Technology</p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 lg:hidden">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif font-bold text-lg">
                B
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-foreground leading-tight">BYCOHTECH</p>
                <p className="text-xs text-muted-foreground leading-tight">Portal</p>
              </div>
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
              Welcome to the Portal
            </h2>
            <p className="text-muted-foreground text-sm">
              Select your role to continue
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-8 space-y-3">
            <p className="text-sm font-medium text-foreground mb-3">I am a:</p>
            
            {/* Staff Role Button */}
            <button
              onClick={() => {
                setSelectedRole("staff")
                setError("")
              }}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200",
                selectedRole === "staff"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/30 hover:bg-muted/50"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                selectedRole === "staff" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <IdCard className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className={cn(
                  "font-semibold",
                  selectedRole === "staff" ? "text-primary" : "text-foreground"
                )}>Staff</p>
                <p className="text-sm text-muted-foreground">Access staff portal and resources</p>
              </div>
              <div className={cn(
                "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                selectedRole === "staff" ? "border-primary bg-primary" : "border-muted-foreground"
              )}>
                {selectedRole === "staff" && (
                  <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                )}
              </div>
            </button>

            {/* Student Role Button */}
            <button
              onClick={() => {
                setSelectedRole("student")
                setError("")
              }}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200",
                selectedRole === "student"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/30 hover:bg-muted/50"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                selectedRole === "student" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className={cn(
                  "font-semibold",
                  selectedRole === "student" ? "text-primary" : "text-foreground"
                )}>Student</p>
                <p className="text-sm text-muted-foreground">Access student portal and results</p>
              </div>
              <div className={cn(
                "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                selectedRole === "student" ? "border-primary bg-primary" : "border-muted-foreground"
              )}>
                {selectedRole === "student" && (
                  <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                )}
              </div>
            </button>
          </div>

          {/* Login Form - Shows after role selection */}
          {selectedRole && (
            <form className="space-y-5" onSubmit={handleLogin}>
              {selectedRole === "student" ? (
                <div>
                  <label htmlFor="portal-matric" className="block text-sm font-medium text-foreground mb-1.5">
                    Matric Number
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      id="portal-matric"
                      value={matricNumber}
                      onChange={(e) => setMatricNumber(e.target.value)}
                      className="w-full rounded-lg border border-input bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="BSCHT/2024/001"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor="portal-staff-id" className="block text-sm font-medium text-foreground mb-1.5">
                    Staff ID
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      id="portal-staff-id"
                      value={staffId}
                      onChange={(e) => setStaffId(e.target.value)}
                      className="w-full rounded-lg border border-input bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="BSCHT/STF/001"
                    />
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="portal-password" className="block text-sm font-medium text-foreground">
                    Password
                  </label>
                  <button type="button" className="text-xs text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="portal-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-input bg-card pl-10 pr-12 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">{error}</p>
              )}

              <Button type="submit" className="w-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 py-2.5">
                Sign In to {selectedRole === "staff" ? "Staff" : "Student"} Portal
              </Button>

              {/* Demo Credentials Notice */}
              <div className="p-3 bg-muted/50 rounded-lg border border-border">
                <p className="text-xs text-muted-foreground text-center">
                  <span className="font-semibold">Demo Credentials:</span> {selectedRole === "student" ? "Student" : "Staff"}: <code className="bg-muted px-1 py-0.5 rounded text-foreground">demo</code> / <code className="bg-muted px-1 py-0.5 rounded text-foreground">demo</code>
                </p>
              </div>
            </form>
          )}

          {!selectedRole && (
            <div className="text-center text-sm text-muted-foreground">
              Please select a role above to continue
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Back to Main Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
