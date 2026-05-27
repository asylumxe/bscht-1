"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail, MapPin, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Welcome", href: "/#welcome" },
      { label: "History", href: "/#history" },
      { label: "Vision & Mission", href: "/#vision" },
      { label: "Provost's Timeline", href: "/#provosts-timeline" },
      { label: "Academic Structure", href: "/#structure" },
      { label: "Downloads", href: "/#downloads" },
    ],
  },
  {
    label: "Leadership & Staff",
    href: "/leadership",
    children: [
      { label: "Governing Council", href: "/leadership#governing-council" },
      { label: "Principal Officers", href: "/leadership#principal-officers" },
      { label: "Directorship", href: "/leadership#directorship" },
      { label: "Student Affairs", href: "/leadership#student-affairs" },
      { label: "Heads of Departments/Units", href: "/leadership#departments" },
      { label: "School of Allied Medicine", href: "/leadership#school-allied-medicine" },
      { label: "School of Public Health", href: "/leadership#school-public-health" },
      { label: "School of Foundation Studies", href: "/leadership#school-foundation-studies" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Community Health", href: "/academics#community-health" },
      { label: "Environmental Health", href: "/academics#environmental-health" },
      { label: "Medical Lab Technology", href: "/academics#medical-lab" },
      { label: "Pharmacy Technology", href: "/academics#pharmacy" },
      { label: "Library", href: "/academics#library" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Library", href: "/resources#library" },
      { label: "Webmail", href: "/resources#webmail" },
    ],
  },
  {
    label: "Admission",
    href: "/admissions",
    children: [
      { label: "Admission Guideline", href: "/admissions#guideline" },
      { label: "Admission Requirements", href: "/admissions#requirements" },
      { label: "Admission Online Form", href: "/admissions#form" },
      { label: "Admission Status", href: "/admissions#status" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const [mobileHeaderVisible, setMobileHeaderVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 10)
      
      // Mobile header hide/show logic
      if (window.innerWidth < 1024) {
        if (currentScrollY < lastScrollY) {
          // Scrolling up - show header
          setMobileHeaderVisible(true)
        } else if (currentScrollY > lastScrollY + 50) {
          // Scrolling down significantly - hide header
          setMobileHeaderVisible(false)
        }
      }
      setLastScrollY(currentScrollY)
    }
    
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  // Close mobile menu on route change / resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false)
        setMobileExpanded(null)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const toggleMobileDropdown = (label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label))
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm">
          <div className="hidden items-center gap-6 md:flex">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              +238037048093
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              registrar@bscht.edu.ng
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Otuogidi, Ogbia, Bayelsa State
            </span>
          </div>

        </div>
      </div>

      {/* Main Nav */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled ? "bg-background/95 backdrop-blur-sm shadow-sm border-border" : "bg-background border-transparent",
          "lg:translate-y-0",
          !mobileHeaderVisible && "lg:translate-y-0 -translate-y-full"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif font-bold text-lg">
              <img
                src="/images/logo.png"
                alt="logo"
              />
            </div>
            <div>
              <p className="font-serif text-base sm:text-lg font-bold leading-tight text-foreground">BYCOHTECH</p>
              <p className="hidden text-xs text-muted-foreground leading-tight sm:block">Bayelsa State College of Health Technology</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-0 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 group-hover:text-primary"
                >
                  {link.label}
                  {link.children && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />}
                </Link>
                {link.children && (
                  <div className="absolute left-0 top-full invisible group-hover:visible z-50 min-w-56 rounded-lg border border-primary/20 bg-card shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pt-2">
                    <div className="bg-card rounded-lg overflow-hidden py-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-primary/5 hover:text-primary hover:pl-5"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button asChild size="sm" className="hidden bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 lg:inline-flex">
              <Link href="/apply">Apply Now</Link>
            </Button>
            <button
              className="lg:hidden rounded-md p-2 text-foreground hover:bg-muted"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu -- Full Screen Overlay */}
        <div
          className={cn(
            "fixed inset-0 top-0 z-[60] bg-card transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
          style={{ backgroundColor: "rgb(255, 255, 255)" }}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif font-bold text-base">
                B
              </div>
              <p className="font-serif text-base font-bold text-foreground">BYCOHTECH</p>
            </Link>
            <button
              className="rounded-md p-2 text-foreground hover:bg-muted"
              onClick={() => { setMobileOpen(false); setMobileExpanded(null) }}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.children ? (
                    <>
                      <button
                        onClick={() => toggleMobileDropdown(link.label)}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                        aria-expanded={mobileExpanded === link.label}
                      >
                        {link.label}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-muted-foreground transition-transform duration-200",
                            mobileExpanded === link.label && "rotate-180"
                          )}
                        />
                      </button>
                      <div
                        className={cn(
                          "overflow-hidden transition-all duration-300 ease-in-out",
                          mobileExpanded === link.label ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="ml-4 border-l-2 border-primary/20 pl-4 py-1">
                          <Link
                            href={link.href}
                            className="block rounded-md px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-muted"
                            onClick={() => { setMobileOpen(false); setMobileExpanded(null) }}
                          >
                            View All {link.label}
                          </Link>
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              onClick={() => { setMobileOpen(false); setMobileExpanded(null) }}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="block rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                      onClick={() => { setMobileOpen(false); setMobileExpanded(null) }}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile CTA */}
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              <Button asChild className="w-full bg-secondary text-secondary-foreground font-semibold py-3">
                <Link href="/apply" onClick={() => setMobileOpen(false)}>Apply Now</Link>
              </Button>
            </div>

            {/* Mobile Contact Info */}
            <div className="mt-6 border-t border-border pt-6 space-y-3">
              <a href="tel:+238037048093" className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" /> +238037048093
              </a>
              <a href="mailto:registrar@bscht.edu.ng" className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" /> registrar@bscht.edu.ng
              </a>
              <span className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" /> Otuogidi, Ogbia, Bayelsa State
              </span>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
