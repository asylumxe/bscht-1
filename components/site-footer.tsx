import Link from "next/link"
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Leadership & Staff", href: "/leadership" },
  { label: "Academics", href: "/academics" },
  { label: "Admission", href: "/admissions" },
  { label: "Contact Us", href: "/contact" },
]

const departments = [
  { label: "Community Health", href: "/academics#community-health" },
  { label: "Environmental Health", href: "/academics#environmental-health" },
  { label: "Medical Lab Technology", href: "/academics#medical-lab" },
  { label: "Pharmacy Technology", href: "/academics#pharmacy" },
  { label: "Health Information Management", href: "/academics#him" },
  { label: "Dental Health Technology", href: "/academics#dental" },
]

const leadershipLinks = [
  { label: "Governing Council", href: "/leadership#governing-council" },
  { label: "Principal Officers", href: "/leadership#principal-officers" },
  { label: "Directorship", href: "/leadership#directorship" },
  { label: "Student Affairs", href: "/leadership#student-affairs" },
  { label: "Heads of Departments", href: "/leadership#departments" },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground text-primary font-serif font-bold text-lg">
                B
              </div>
              <div>
                <p className="font-serif text-lg font-bold leading-tight">BYCOHTECH</p>
                <p className="text-xs opacity-70 leading-tight">College of Health Technology</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-80 mb-6">
              Bayelsa State College of Health Technology, Otuogidi - Training the next generation of healthcare
              professionals with excellence, compassion, and innovation since 2000.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm opacity-80 transition-opacity hover:opacity-100"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Leadership */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold">Leadership</h3>
            <ul className="space-y-2.5">
              {leadershipLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm opacity-80 transition-opacity hover:opacity-100"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
                <span className="opacity-80">Otuogidi, Ogbia Local Government Area, Bayelsa State, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 shrink-0 opacity-70" />
                <span className="opacity-80">+238037048093</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 opacity-70" />
                <span className="opacity-80">registrar@bscht.edu.ng</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs opacity-70 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Bayelsa State College of Health Technology. All rights reserved.</p>
          <p>Otuogidi, Ogbia LGA, Bayelsa State, Nigeria</p>
        </div>
      </div>
    </footer>
  )
}
