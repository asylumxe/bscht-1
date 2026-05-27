import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import Link from "next/link"
import { BookOpen, FlaskConical, Leaf, Pill, Users, HeartPulse, Stethoscope, GraduationCap, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Academics | BYCOHTECH - Bayelsa State College of Health Technology",
  description: "Explore academic departments and programmes at Bayelsa State College of Health Technology.",
}

const departments = [
  {
    id: "community-health",
    name: "Community Health",
    icon: Users,
    image: "/images/slide2.jpg",
    alt: "Academics page image 1 – Community health outreach programme",
    description: "The Department of Community Health trains community health extension workers (CHEWs) and community health officers (CHOs) who serve as the backbone of Nigeria's primary healthcare system.",
    programmes: ["Community Health Extension Worker (CHEW)", "Senior Community Health Extension Worker"],
    duration: "3 Years (ND equivalent)",
  },
  {
    id: "environmental-health",
    name: "Environmental Health Technology",
    icon: Leaf,
    image: "/images/dept-environmental-health.jpg",
    alt: "Academics page image 2 – Environmental health laboratory and field work",
    description: "This department trains environmental health officers responsible for monitoring environmental conditions, ensuring proper sanitation, pest control, and protecting public health from environmental hazards.",
    programmes: ["ND Environmental Health Technology", "HND Environmental Health Technology"],
    duration: "2-4 Years",
  },
  {
    id: "medical-lab",
    name: "Medical Laboratory Technology",
    icon: FlaskConical,
    image: "/images/dept-medical-lab.jpg",
    alt: "Academics page image 3 – Medical laboratory science and diagnostics",
    description: "The Department of Medical Laboratory Technology produces competent medical laboratory scientists skilled in performing diagnostic tests that guide clinical decisions in patient care.",
    programmes: ["ND Medical Laboratory Technology", "HND Medical Laboratory Technology"],
    duration: "2-4 Years",
  },
  {
    id: "pharmacy",
    name: "Pharmacy Technology",
    icon: Pill,
    image: "/images/dept-pharmacy.jpg",
    alt: "Academics page image 4 – Pharmacy dispensing and pharmaceutical training",
    description: "This department trains pharmacy technicians who assist pharmacists in the preparation, dispensing, and management of pharmaceutical products and patient medication.",
    programmes: ["ND Pharmacy Technology", "HND Pharmacy Technology"],
    duration: "2-4 Years",
  },
  {
    id: "health-information",
    name: "Health Information Management",
    icon: BookOpen,
    image: "/images/students-classroom.jpg",
    alt: "Academics page image 5 – Health information management classroom session",
    description: "The department trains professionals in the collection, analysis, storage, and dissemination of health data and records, supporting healthcare planning and decision-making.",
    programmes: ["ND Health Information Management", "HND Health Information Management"],
    duration: "2-4 Years",
  },
  {
    id: "public-health-nursing",
    name: "Public Health Nursing",
    icon: HeartPulse,
    image: "/images/student1.jpeg",
    alt: "Academics page image 6 – Public health nursing students in practice",
    description: "This programme prepares nurses for community and public health nursing practice, equipping them with skills to deliver preventive and promotive healthcare services.",
    programmes: ["Public Health Nursing Certificate"],
    duration: "2 Years",
  },
  {
    id: "dental-health",
    name: "Dental Health Technology",
    icon: Stethoscope,
    image: "/images/slide3 alt.jpeg",
    alt: "Academics page image 7 – Dental health technology training",
    description: "The department produces dental therapists and dental technicians trained to provide preventive and basic restorative dental care services.",
    programmes: ["ND Dental Health Technology"],
    duration: "3 Years",
  },
  {
    id: "general-studies",
    name: "General Studies",
    icon: GraduationCap,
    image: "/images/student.jpeg",
    alt: "Academics page image 8 – General studies lecture hall",
    description: "The Department of General Studies provides foundational courses in English, Mathematics, Social Sciences, and other general education requirements for all students across the College.",
    programmes: ["Foundational Courses", "Elective Courses"],
    duration: "Continuous",
  },
]

export default function AcademicsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative bg-primary py-20 lg:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Academic Departments
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Explore our diverse range of health technology programmes designed to produce competent healthcare professionals.
            </p>
          </div>
        </section>

        {/* Departments */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {departments.map((dept, index) => (
                <div
                  key={dept.id}
                  id={dept.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center scroll-mt-28 ${
                    index % 2 !== 0 ? "lg:direction-rtl" : ""
                  }`}
                  style={{ scrollMarginTop: "112px" }}
                >
                  <div className={index % 2 !== 0 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <dept.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-semibold tracking-wider uppercase text-primary">
                        Department
                      </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-4 text-balance">
                      {dept.name}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {dept.description}
                    </p>
                    <div className="space-y-3 mb-6">
                      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Programmes Offered</h3>
                      {dept.programmes.map((prog) => (
                        <div key={prog} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {prog}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>Duration: {dept.duration}</span>
                    </div>
                  </div>
                  <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={dept.image}
                        alt={dept.alt}
                        width={600}
                        height={400}
                        className="w-full h-72 lg:h-80 object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Ready to Start Your Healthcare Career?
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
              Apply now and join thousands of graduates making a difference in healthcare delivery across Nigeria.
            </p>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90">
              <Link href="/admissions">Apply for Admission</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
