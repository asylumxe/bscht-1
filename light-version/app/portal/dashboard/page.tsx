"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  BookOpen, ChevronDown, CreditCard, FileText, GraduationCap, Home, LogOut, Menu, Bell,
  Settings, User, Calendar, CheckCircle, Clock, BarChart3, X, Printer, Users, Briefcase,
  ClipboardList, UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const studentSidebarLinks = [
  { label: "Dashboard", href: "/portal/dashboard", icon: Home },
  { label: "My Courses", href: "/portal/dashboard", icon: BookOpen },
  { label: "Results", href: "/portal/dashboard", icon: FileText },
  { label: "Course Registration", href: "/portal/dashboard", icon: GraduationCap },
  { label: "Fees & Payments", href: "/portal/dashboard", icon: CreditCard },
  { label: "Profile", href: "/portal/dashboard", icon: User },
  { label: "Settings", href: "/portal/dashboard", icon: Settings },
]

const staffSidebarLinks = [
  { label: "Dashboard", href: "/portal/dashboard", icon: Home },
  { label: "My Students", href: "/portal/dashboard", icon: Users },
  { label: "Grade Entry", href: "/portal/dashboard", icon: ClipboardList },
  { label: "Attendance", href: "/portal/dashboard", icon: UserCheck },
  { label: "Reports", href: "/portal/dashboard", icon: FileText },
  { label: "Profile", href: "/portal/dashboard", icon: User },
  { label: "Settings", href: "/portal/dashboard", icon: Settings },
]

const studentData = {
  name: "Ebikebina Amasuomo",
  matric: "BSCHT/2023/MLT/045",
  department: "Medical Laboratory Technology",
  level: "ND II",
  session: "2025/2026",
  semester: "First Semester",
  gpa: "3.72",
  cgpa: "3.65",
  status: "Active",
  email: "e.amasuomo@student.bscht.edu.ng",
}

const staffData = {
  name: "Dr. Ogwo Joseph Chidiebere",
  staffId: "BSCHT/STF/MED/012",
  department: "Medical Services",
  position: "Director of Medical Services",
  session: "2025/2026",
  semester: "First Semester",
  status: "Active",
  email: "j.ogwo@bscht.edu.ng",
  courses: 3,
  students: 145,
}

const courses = [
  { code: "MLT 201", title: "Clinical Chemistry I", units: 3, grade: "A", status: "Registered" },
  { code: "MLT 203", title: "Haematology & Blood Transfusion II", units: 4, grade: "B+", status: "Registered" },
  { code: "MLT 205", title: "Histopathology & Cytology I", units: 3, grade: "A", status: "Registered" },
  { code: "MLT 207", title: "Medical Microbiology II", units: 4, grade: "B+", status: "Registered" },
  { code: "GNS 201", title: "Use of English III", units: 2, grade: "A", status: "Registered" },
  { code: "GNS 203", title: "Computer Appreciation", units: 2, grade: "A", status: "Registered" },
]

const staffCourses = [
  { code: "MED 301", title: "Clinical Practice I", students: 48, avgScore: 68.5 },
  { code: "MED 305", title: "Emergency Medicine", students: 52, avgScore: 71.2 },
  { code: "MED 401", title: "Advanced Clinical Practice", students: 45, avgScore: 65.8 },
]

const notices = [
  { title: "Course Registration Deadline Extended", date: "Feb 28, 2026", type: "Important" },
  { title: "Mid-Semester Exams Timetable Released", date: "Feb 20, 2026", type: "Academic" },
  { title: "School Fees Payment Reminder", date: "Feb 15, 2026", type: "Finance" },
  { title: "Career Fair & Health Expo 2026", date: "Feb 10, 2026", type: "Event" },
]

const staffNotices = [
  { title: "Grade Submission Deadline: March 15", date: "Feb 28, 2026", type: "Important" },
  { title: "Staff Meeting: Semester Review", date: "Feb 25, 2026", type: "Meeting" },
  { title: "Professional Development Workshop", date: "Feb 20, 2026", type: "Training" },
  { title: "Academic Calendar Update", date: "Feb 15, 2026", type: "Academic" },
]

const upcomingEvents = [
  { title: "Clinical Chemistry Lab Practical", date: "Mar 8, 2026", time: "10:00 AM" },
  { title: "Haematology Mid-Term Test", date: "Mar 12, 2026", time: "9:00 AM" },
  { title: "Department Meeting", date: "Mar 15, 2026", time: "2:00 PM" },
]

const staffSchedule = [
  { title: "MED 301 Lecture", date: "Mar 8, 2026", time: "9:00 AM", venue: "Hall A" },
  { title: "Department Meeting", date: "Mar 10, 2026", time: "2:00 PM", venue: "Conference Room" },
  { title: "MED 305 Practical", date: "Mar 12, 2026", time: "11:00 AM", venue: "Lab 3" },
]

type StudentTabType = "overview" | "courses" | "results" | "registration" | "fees" | "profile"
type StaffTabType = "overview" | "students" | "grades" | "attendance" | "reports" | "profile"

function DashboardContent() {
  const searchParams = useSearchParams()
  const [role, setRole] = useState<"student" | "staff">("student")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeStudentTab, setActiveStudentTab] = useState<StudentTabType>("overview")
  const [activeStaffTab, setActiveStaffTab] = useState<StaffTabType>("overview")

  useEffect(() => {
    const roleParam = searchParams.get("role")
    if (roleParam === "staff") {
      setRole("staff")
    } else {
      setRole("student")
    }
  }, [searchParams])

  const isStaff = role === "staff"
  const sidebarLinks = isStaff ? staffSidebarLinks : studentSidebarLinks
  const userData = isStaff ? staffData : studentData

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif font-bold text-sm">
              B
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-foreground leading-tight">BYCOHTECH</p>
              <p className="text-[10px] text-muted-foreground leading-tight">{isStaff ? "Staff" : "Student"} Portal</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-muted-foreground hover:text-foreground" aria-label="Close sidebar">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto">
          <ul className="space-y-1">
            {sidebarLinks.map((link, i) => {
              const studentTabMap: Record<number, StudentTabType> = {
                0: "overview", 1: "courses", 2: "results", 3: "registration", 4: "fees", 5: "profile", 6: "profile",
              }
              const staffTabMap: Record<number, StaffTabType> = {
                0: "overview", 1: "students", 2: "grades", 3: "attendance", 4: "reports", 5: "profile", 6: "profile",
              }
              const tab = isStaff ? staffTabMap[i] ?? "overview" : studentTabMap[i] ?? "overview"
              const isActive = isStaff 
                ? (activeStaffTab === tab && (i < 6 || (i === 6 && activeStaffTab === "profile")))
                : (activeStudentTab === tab && (i < 6 || (i === 6 && activeStudentTab === "profile")))
              return (
                <li key={link.label}>
                  <button
                    onClick={() => {
                      if (isStaff) {
                        setActiveStaffTab(tab as StaffTabType)
                      } else {
                        setActiveStudentTab(tab as StudentTabType)
                      }
                      setSidebarOpen(false)
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <link.icon className="h-4 w-4 flex-shrink-0" />
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="p-3 border-t border-border">
          <Link
            href="/portal"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-6 py-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-foreground" aria-label="Open sidebar">
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-serif text-lg font-bold text-foreground capitalize">
                  {isStaff 
                    ? (activeStaffTab === "overview" ? "Staff Dashboard" : activeStaffTab.replace("-", " "))
                    : (activeStudentTab === "overview" ? "Dashboard" : activeStudentTab.replace("-", " "))
                  }
                </h1>
                <p className="text-xs text-muted-foreground">{userData.session} - {userData.semester}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-secondary" />
              </button>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
                  {userData.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-foreground leading-tight">{userData.name}</p>
                  <p className="text-xs text-muted-foreground leading-tight">
                    {isStaff ? (staffData as typeof staffData).staffId : (studentData as typeof studentData).matric}
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          {isStaff ? (
            <>
              {activeStaffTab === "overview" && <StaffOverviewTab />}
              {activeStaffTab === "students" && <StaffStudentsTab />}
              {activeStaffTab === "grades" && <StaffGradesTab />}
              {activeStaffTab === "attendance" && <StaffAttendanceTab />}
              {activeStaffTab === "reports" && <StaffReportsTab />}
              {activeStaffTab === "profile" && <StaffProfileTab />}
            </>
          ) : (
            <>
              {activeStudentTab === "overview" && <OverviewTab />}
              {activeStudentTab === "courses" && <CoursesTab />}
              {activeStudentTab === "results" && <ResultsTab />}
              {activeStudentTab === "registration" && <RegistrationTab />}
              {activeStudentTab === "fees" && <FeesTab />}
              {activeStudentTab === "profile" && <ProfileTab />}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

function DashboardPageSkeleton() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <DashboardContent />
    </Suspense>
  )
}

// Student Tabs
function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Current GPA", value: studentData.gpa, icon: BarChart3, color: "text-primary bg-primary/10" },
          { label: "CGPA", value: studentData.cgpa, icon: GraduationCap, color: "text-secondary bg-secondary/20" },
          { label: "Courses", value: `${courses.length}`, icon: BookOpen, color: "text-accent bg-accent/10" },
          { label: "Credit Units", value: `${courses.reduce((a, c) => a + c.units, 0)}`, icon: CheckCircle, color: "text-primary bg-primary/10" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-4 lg:p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={cn("p-2 rounded-lg", stat.color)}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground font-serif">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Info Card */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Student Profile</h3>
          <div className="flex flex-col items-center text-center mb-5">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-2xl mb-3">
              EA
            </div>
            <p className="font-semibold text-foreground">{studentData.name}</p>
            <p className="text-xs text-muted-foreground">{studentData.matric}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              <CheckCircle className="h-3 w-3" /> {studentData.status}
            </span>
          </div>
          <div className="space-y-3 text-sm">
            {[
              { label: "Department", value: studentData.department },
              { label: "Level", value: studentData.level },
              { label: "Session", value: studentData.session },
              { label: "Semester", value: studentData.semester },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notices */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Notices</h3>
          <div className="space-y-3">
            {notices.map((notice) => (
              <div key={notice.title} className="flex gap-3 items-start">
                <div className={cn(
                  "mt-0.5 h-2 w-2 rounded-full flex-shrink-0",
                  notice.type === "Important" ? "bg-destructive" :
                  notice.type === "Finance" ? "bg-secondary" :
                  notice.type === "Academic" ? "bg-primary" : "bg-accent"
                )} />
                <div>
                  <p className="text-sm font-medium text-foreground leading-snug">{notice.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{notice.date}</span>
                    <span className="text-[10px] font-semibold text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{notice.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground leading-snug">{event.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {event.date} at {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current Courses Preview */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif font-bold text-foreground">Registered Courses</h3>
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
            {studentData.semester}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2.5 px-3 text-left font-semibold text-foreground">Code</th>
                <th className="py-2.5 px-3 text-left font-semibold text-foreground">Course Title</th>
                <th className="py-2.5 px-3 text-center font-semibold text-foreground">Units</th>
                <th className="py-2.5 px-3 text-center font-semibold text-foreground">Grade</th>
                <th className="py-2.5 px-3 text-center font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.code} className="border-b border-border/50 last:border-b-0">
                  <td className="py-2.5 px-3 font-medium text-primary">{course.code}</td>
                  <td className="py-2.5 px-3 text-foreground">{course.title}</td>
                  <td className="py-2.5 px-3 text-center text-muted-foreground">{course.units}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="font-semibold text-primary">{course.grade}</span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      <CheckCircle className="h-3 w-3" /> {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border bg-muted/50">
                <td className="py-2.5 px-3 font-semibold text-foreground" colSpan={2}>Total</td>
                <td className="py-2.5 px-3 text-center font-semibold text-foreground">{courses.reduce((a, c) => a + c.units, 0)}</td>
                <td className="py-2.5 px-3 text-center font-semibold text-primary">{studentData.gpa} GPA</td>
                <td className="py-2.5 px-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}

function CoursesTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">My Courses</h2>
        <p className="text-sm text-muted-foreground mb-6">{studentData.semester} - {studentData.session}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.code} className="border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{course.code}</span>
                <span className="text-xs text-muted-foreground">{course.units} Units</span>
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-2">{course.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <CheckCircle className="h-3 w-3 text-primary" /> {course.status}
                </span>
                <span className="text-sm font-bold text-primary">{course.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ResultsTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-foreground mb-1">Academic Results</h2>
            <p className="text-sm text-muted-foreground">{studentData.semester} - {studentData.session}</p>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Printer className="h-4 w-4" /> Print Results
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-primary font-serif">{studentData.gpa}</p>
            <p className="text-xs text-muted-foreground">Current GPA</p>
          </div>
          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-secondary-foreground font-serif">{studentData.cgpa}</p>
            <p className="text-xs text-muted-foreground">CGPA</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-foreground font-serif">{courses.reduce((a, c) => a + c.units, 0)}</p>
            <p className="text-xs text-muted-foreground">Total Units</p>
          </div>
          <div className="bg-muted rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-foreground font-serif">{courses.length}</p>
            <p className="text-xs text-muted-foreground">Courses</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-3 px-4 text-left font-semibold text-foreground">S/N</th>
                <th className="py-3 px-4 text-left font-semibold text-foreground">Course Code</th>
                <th className="py-3 px-4 text-left font-semibold text-foreground">Course Title</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Units</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Grade</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Remark</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, i) => (
                <tr key={course.code} className="border-b border-border/50">
                  <td className="py-3 px-4 text-muted-foreground">{i + 1}</td>
                  <td className="py-3 px-4 font-medium text-primary">{course.code}</td>
                  <td className="py-3 px-4 text-foreground">{course.title}</td>
                  <td className="py-3 px-4 text-center text-muted-foreground">{course.units}</td>
                  <td className="py-3 px-4 text-center font-bold text-primary">{course.grade}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Pass</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function RegistrationTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">Course Registration</h2>
        <p className="text-sm text-muted-foreground mb-6">Register for courses in {studentData.semester} - {studentData.session}</p>

        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 flex items-start gap-3">
          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-foreground text-sm">Registration Status: Complete</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              You have successfully registered for {courses.length} courses ({courses.reduce((a, c) => a + c.units, 0)} credit units) this semester.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.code} className="flex items-center justify-between border border-border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <input type="checkbox" checked readOnly className="h-4 w-4 rounded accent-primary" aria-label={`${course.code} registered`} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{course.code} - {course.title}</p>
                  <p className="text-xs text-muted-foreground">{course.units} Credit Units</p>
                </div>
              </div>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Registered</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <Button className="bg-primary text-primary-foreground font-semibold hover:bg-primary/90 gap-2">
            <Printer className="h-4 w-4" /> Print Registration Form
          </Button>
        </div>
      </div>
    </div>
  )
}

function FeesTab() {
  const fees = [
    { item: "Tuition Fee", amount: "75,000.00", status: "Paid" },
    { item: "Laboratory Fee", amount: "15,000.00", status: "Paid" },
    { item: "Development Levy", amount: "10,000.00", status: "Paid" },
    { item: "ICT Fee", amount: "5,000.00", status: "Paid" },
    { item: "Medical Fee", amount: "3,000.00", status: "Pending" },
    { item: "Library Fee", amount: "2,000.00", status: "Pending" },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Total Fees</p>
          <p className="text-2xl font-bold text-foreground font-serif">N110,000</p>
        </div>
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Amount Paid</p>
          <p className="text-2xl font-bold text-primary font-serif">N105,000</p>
        </div>
        <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-5">
          <p className="text-xs text-muted-foreground mb-1">Outstanding</p>
          <p className="text-2xl font-bold text-secondary-foreground font-serif">N5,000</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-xl font-bold text-foreground">Fee Breakdown</h2>
          <Button variant="outline" size="sm" className="gap-2">
            <Printer className="h-4 w-4" /> Print Receipt
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-3 px-4 text-left font-semibold text-foreground">Fee Item</th>
                <th className="py-3 px-4 text-right font-semibold text-foreground">Amount (N)</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => (
                <tr key={fee.item} className="border-b border-border/50">
                  <td className="py-3 px-4 text-foreground">{fee.item}</td>
                  <td className="py-3 px-4 text-right font-medium text-foreground">{fee.amount}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      fee.status === "Paid"
                        ? "text-primary bg-primary/10"
                        : "text-secondary-foreground bg-secondary/30"
                    )}>
                      {fee.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <Button className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 gap-2">
            <CreditCard className="h-4 w-4" /> Make Payment
          </Button>
        </div>
      </div>
    </div>
  )
}

function ProfileTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-6">Student Profile</h2>

        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-3xl flex-shrink-0">
            EA
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{studentData.name}</h3>
            <p className="text-sm text-muted-foreground">{studentData.matric}</p>
            <p className="text-sm text-muted-foreground">{studentData.email}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              <CheckCircle className="h-3 w-3" /> {studentData.status} Student
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Full Name", value: studentData.name },
            { label: "Matric Number", value: studentData.matric },
            { label: "Department", value: studentData.department },
            { label: "Level", value: studentData.level },
            { label: "Session", value: studentData.session },
            { label: "Semester", value: studentData.semester },
            { label: "Email", value: studentData.email },
            { label: "Status", value: studentData.status },
          ].map((item) => (
            <div key={item.label}>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{item.label}</label>
              <p className="text-sm font-medium text-foreground bg-muted rounded-lg px-3 py-2.5">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Staff Tabs
function StaffOverviewTab() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Students", value: `${staffData.students}`, icon: Users, color: "text-primary bg-primary/10" },
          { label: "Courses", value: `${staffData.courses}`, icon: BookOpen, color: "text-secondary bg-secondary/20" },
          { label: "Department", value: "Medical", icon: Briefcase, color: "text-accent bg-accent/10" },
          { label: "Status", value: staffData.status, icon: CheckCircle, color: "text-primary bg-primary/10" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-4 lg:p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={cn("p-2 rounded-lg", stat.color)}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground font-serif">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Staff Info Card */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Staff Profile</h3>
          <div className="flex flex-col items-center text-center mb-5">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-2xl mb-3">
              OJ
            </div>
            <p className="font-semibold text-foreground">{staffData.name}</p>
            <p className="text-xs text-muted-foreground">{staffData.staffId}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              <CheckCircle className="h-3 w-3" /> {staffData.status}
            </span>
          </div>
          <div className="space-y-3 text-sm">
            {[
              { label: "Department", value: staffData.department },
              { label: "Position", value: staffData.position },
              { label: "Session", value: staffData.session },
              { label: "Semester", value: staffData.semester },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium text-foreground text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Notices */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Notices</h3>
          <div className="space-y-3">
            {staffNotices.map((notice) => (
              <div key={notice.title} className="flex gap-3 items-start">
                <div className={cn(
                  "mt-0.5 h-2 w-2 rounded-full flex-shrink-0",
                  notice.type === "Important" ? "bg-destructive" :
                  notice.type === "Meeting" ? "bg-secondary" :
                  notice.type === "Training" ? "bg-primary" : "bg-accent"
                )} />
                <div>
                  <p className="text-sm font-medium text-foreground leading-snug">{notice.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{notice.date}</span>
                    <span className="text-[10px] font-semibold text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{notice.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-card border border-border rounded-xl p-5 lg:col-span-1">
          <h3 className="font-serif font-bold text-foreground mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {staffSchedule.map((event) => (
              <div key={event.title} className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground leading-snug">{event.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {event.date} at {event.time} - {event.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Courses */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif font-bold text-foreground">My Courses</h3>
          <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
            {staffData.semester}
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {staffCourses.map((course) => (
            <div key={course.code} className="border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{course.code}</span>
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-3">{course.title}</h4>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{course.students} Students</span>
                <span>Avg: {course.avgScore}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StaffStudentsTab() {
  const students = [
    { name: "Jackson Michael", matric: "BSCHT/2023/MLT/045", level: "ND II", status: "Active" },
    { name: "Onyeka Chukwuma", matric: "BSCHT/2023/MLT/032", level: "ND II", status: "Active" },
    { name: "Blessing Okonkwo", matric: "BSCHT/2023/MLT/018", level: "ND II", status: "Active" },
    { name: "Godwin Ekubo", matric: "BSCHT/2023/MLT/055", level: "ND II", status: "Active" },
    { name: "Sarah Igwe", matric: "BSCHT/2023/MLT/027", level: "ND II", status: "Pending" },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">My Students</h2>
        <p className="text-sm text-muted-foreground mb-6">Students enrolled in your courses</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="py-3 px-4 text-left font-semibold text-foreground">S/N</th>
                <th className="py-3 px-4 text-left font-semibold text-foreground">Name</th>
                <th className="py-3 px-4 text-left font-semibold text-foreground">Matric No.</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Level</th>
                <th className="py-3 px-4 text-center font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, i) => (
                <tr key={student.matric} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 px-4 text-muted-foreground">{i + 1}</td>
                  <td className="py-3 px-4 font-medium text-foreground">{student.name}</td>
                  <td className="py-3 px-4 text-primary">{student.matric}</td>
                  <td className="py-3 px-4 text-center text-muted-foreground">{student.level}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      student.status === "Active" ? "text-primary bg-primary/10" : "text-secondary-foreground bg-secondary/30"
                    )}>
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StaffGradesTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">Grade Entry</h2>
        <p className="text-sm text-muted-foreground mb-6">Enter and manage student grades</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {staffCourses.map((course) => (
            <div key={course.code} className="border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{course.code}</span>
                <span className="text-xs text-muted-foreground">{course.students} students</span>
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-3">{course.title}</h4>
              <Button size="sm" className="w-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90">
                Enter Grades
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StaffAttendanceTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">Attendance Management</h2>
        <p className="text-sm text-muted-foreground mb-6">Track and manage student attendance</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {staffCourses.map((course) => (
            <div key={course.code} className="border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{course.code}</span>
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-3">{course.title}</h4>
              <Button size="sm" variant="outline" className="w-full">
                Take Attendance
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StaffReportsTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-1">Reports</h2>
        <p className="text-sm text-muted-foreground mb-6">Generate and view reports</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: "Student Performance Report", description: "View performance statistics for your courses" },
            { title: "Attendance Report", description: "Summary of attendance records" },
            { title: "Grade Distribution", description: "Analyze grade distribution patterns" },
            { title: "Class Summary", description: "Overview of all your classes" },
          ].map((report) => (
            <div key={report.title} className="border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
              <h4 className="font-semibold text-foreground text-sm mb-2">{report.title}</h4>
              <p className="text-xs text-muted-foreground mb-4">{report.description}</p>
              <Button size="sm" variant="outline">Generate Report</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StaffProfileTab() {
  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="font-serif text-xl font-bold text-foreground mb-6">Staff Profile</h2>

        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          <div className="h-24 w-24 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-3xl flex-shrink-0">
            OJ
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{staffData.name}</h3>
            <p className="text-sm text-muted-foreground">{staffData.staffId}</p>
            <p className="text-sm text-muted-foreground">{staffData.email}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              <CheckCircle className="h-3 w-3" /> {staffData.status} Staff
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Full Name", value: staffData.name },
            { label: "Staff ID", value: staffData.staffId },
            { label: "Department", value: staffData.department },
            { label: "Position", value: staffData.position },
            { label: "Session", value: staffData.session },
            { label: "Semester", value: staffData.semester },
            { label: "Email", value: staffData.email },
            { label: "Status", value: staffData.status },
          ].map((item) => (
            <div key={item.label}>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{item.label}</label>
              <p className="text-sm font-medium text-foreground bg-muted rounded-lg px-3 py-2.5">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
