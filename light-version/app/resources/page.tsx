import Link from "next/link"
import { SiteHeader } from "@/components/site-header"

export const metadata = {
  title: "Resources | BYCOHTECH",
  description: "Library and Webmail resources for Bayelsa State College of Health Technology.",
}

const libraryLinks = [
  { label: "BYCOHTECH E-BOOKS", href: "https://elibrary.bscht.edu.ng/index.php/bscht" },
  { label: "Health InterNetwork Access to Research Initiative", href: "https://www.emro.who.int/information-resources/hinari/" },
  { label: "Wiley Online Library", href: "https://onlinelibrary.wiley.com/" },
  { label: "CSIR Research Space", href: "https://researchspace.csir.co.za/" },
  { label: "World Wide Science", href: "https://worldwidescience.org/" },
  { label: "Biomed Central", href: "https://library.fuotuoke.edu.ng/#" },
  { label: "Bioline International", href: "https://www.bioline.org.br/" },
  { label: "ABC Chemistry", href: "https://www.chemistryabc.com/" },
  { label: "Public Library Science", href: "https://plos.org/" },
  { label: "Open Research Library", href: "https://openresearchlibrary.org/home" },
]

export default function ResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative bg-primary py-20 lg:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Library & Webmail Resources
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore essential academic resources, library portals, and the college webmail service for students and staff.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div id="library" className="grid gap-10 lg:grid-cols-[1.8fr_1fr]">
        <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="overflow-hidden rounded-3xl bg-muted">
            <img
              src="https://bscht.edu.ng/wp-content/uploads/2025/05/pexels-element5-1370295-300x200.jpg"
              alt="Library resources"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-semibold">Library Resources</h2>
            <p className="text-muted-foreground">
              The college library provides access to online e-books, research portals, scientific journals, and academic support services.
              Use the links below to connect directly to key research and knowledge resources.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-background p-5">
            <h3 className="text-xl font-semibold">Resource Summary</h3>
            <p className="mt-3 text-muted-foreground">
              These links help students and staff discover electronic textbooks, scientific journals, research archives, and library support portals.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground">
              <li>Official e-book access through BYCOHTECH library platform.</li>
              <li>International research portals for health sciences.</li>
              <li>Open access journals and scientific libraries.</li>
              <li>Tools for coursework, research, and assignments.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-background p-5">
            <h3 className="text-xl font-semibold">Library Tips</h3>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-foreground">
              <li>Bookmark your most-used portals for fast access.</li>
              <li>Sign in with your institutional credentials when required.</li>
              <li>Use the search features on each site to locate journals and textbooks.</li>
              <li>Keep track of webmail notices for library updates and alerts.</li>
            </ol>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Quick access</h3>
            <dl className="mt-4 space-y-3">
              {libraryLinks.map((link) => (
                <div key={link.href} className="rounded-2xl border border-border bg-card p-4 transition hover:border-primary/40 hover:bg-primary/5">
                  <Link href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Webmail</h3>
            <p className="mt-3 text-muted-foreground">
              Use the official college webmail service for academic communication, notices, and student/staff announcements.
            </p>
            <Link
              href="https://webmail.bscht.edu.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Open Webmail
            </Link>
          </div>
        </aside>
        </div>
        </section>
      </main>
    </>
  )
}
