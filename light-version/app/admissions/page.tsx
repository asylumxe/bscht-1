import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle, FileText, Calendar, CreditCard, ClipboardList, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admissions | BYCOHTECH - Bayelsa State College of Health Technology",
  description: "Apply for admission to Bayelsa State College of Health Technology. Learn about requirements, application process, and available programmes.",
}

const requirements = [
  "Five (5) credits at not more than two sittings in WASSCE/NECO/GCE including English Language, Mathematics, Biology, Chemistry, and Physics.",
  "For Pharmacy Technology: Credits in English Language, Mathematics, Physics, Chemistry, and Biology.",
  "For Medical Laboratory Technology: Credits in English Language, Mathematics, Physics, Chemistry, and Biology.",
  "For Community Health: Credits in English Language, Mathematics, Biology, Chemistry, and one other Science subject.",
  "For Environmental Health Technology: Credits in English Language, Mathematics, Biology, Chemistry, and Physics or Geography.",
  "For Health Information Management: Credits in English Language, Mathematics, Biology, and any two other relevant subjects.",
]

const steps = [
  {
    icon: FileText,
    title: "Obtain Application Form",
    description: "Purchase the admission form online through the College portal or at the College's Bursary Department.",
  },
  {
    icon: ClipboardList,
    title: "Complete the Form",
    description: "Fill in all required personal, academic, and programme-choice details accurately.",
  },
  {
    icon: CreditCard,
    title: "Submit with Documents",
    description: "Upload or submit required documents including O'Level results, birth certificate, and passport photographs.",
  },
  {
    icon: Calendar,
    title: "Screening Exercise",
    description: "Attend the scheduled screening test at the College campus. Shortlisted candidates will be notified.",
  },
  {
    icon: GraduationCap,
    title: "Admission Offer",
    description: "Successful candidates receive admission letters and proceed to registration and payment of fees.",
  },
]

export default function AdmissionsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative bg-primary py-20 lg:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Admissions
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Begin your journey into healthcare. Learn about our admission requirements and application process.
            </p>
          </div>
        </section>

        {/* Requirements */}
        <section id="requirements" className="py-16 lg:py-24 bg-background scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                  Entry Requirements
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
                  Admission Requirements
                </h2>
                <div className="space-y-4">
                  {requirements.map((req, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-muted-foreground leading-relaxed text-sm">{req}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/admission-cta.jpg"
                    alt="Admissions page image 1 – College campus panoramic view for prospective students"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="mt-6 bg-primary/5 border border-primary/20 rounded-xl p-6">
                  <h3 className="font-serif font-bold text-foreground mb-2">Application Fee</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    The application form fee is payable at the College Bursary or through the online portal. 
                    Please check the portal for current session fees and payment details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section id="guideline" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                How To Apply
              </span>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Application Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Follow these simple steps to apply for admission into any of our programmes.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <div key={step.title} className="relative text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div className="absolute top-7 left-1/2 w-full h-px bg-primary/20 hidden lg:block -z-10" 
                    style={{ display: index === steps.length - 1 ? 'none' : undefined }} />
                  <div className="text-xs font-semibold text-primary mb-1">Step {index + 1}</div>
                  <h3 className="font-semibold text-foreground mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Online Form & Status Check */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Online Form */}
              <div id="form" className="scroll-mt-28">
                <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                  Application Form
                </span>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-4">
                  Admission Online Form
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Submit your admission application online through our secure portal. The form is available for all eligible candidates throughout the admission cycle.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Available 24/7 through the student portal</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Secure online submission with automatic confirmation</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Upload all required documents directly through the portal</p>
                  </div>
                </div>
                <Button asChild size="lg" className="bg-primary text-primary-foreground font-semibold hover:bg-primary/90">
                  <a href="https://bscht.edu.ng/portal" target="_blank" rel="noopener noreferrer">
                    Access Application Portal
                  </a>
                </Button>
              </div>

              {/* Status Check */}
              <div id="status" className="scroll-mt-28">
                <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                  Check Status
                </span>
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-4">
                  Admission Status
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Check the status of your admission application in real-time. You can track your application from submission through final admission decision.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Real-time application status updates</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Screening results and admission decisions</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Email notifications at every stage</p>
                  </div>
                </div>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  <a href="https://bscht.edu.ng/portal" target="_blank" rel="noopener noreferrer">
                    Check Application Status
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Portal CTA */}
        <section className="py-16 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Start Your Application Today
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
              Visit the student portal to begin your application process or check your admission status.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90">
                <a href="https://bscht.edu.ng/portal" target="_blank" rel="noopener noreferrer">
                  Apply Online
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                <Link href="/contact">Contact Admissions Office</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
