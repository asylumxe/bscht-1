import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSlider } from "@/components/hero-slider"
import { WelcomeSection } from "@/components/welcome-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { DepartmentsSection } from "@/components/departments-section"
import { AdmissionCTA } from "@/components/admission-cta"
import { VisionMission } from "@/components/about/vision-mission"
import { HistorySection } from "@/components/about/history-section"
import { AcademicStructure } from "@/components/about/academic-structure"
import { ProvostsChronology } from "@/components/about/provosts-chronology"
import { DownloadsSection } from "@/components/downloads-section"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSlider />
        <WelcomeSection />
        {/* About Us Section */}
        <section id="about-us" className="scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 pt-16 lg:pt-20">
            <div className="text-center mb-4">
              <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                About Us
              </span>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground text-balance">
                Learn About BYCOHTECH
              </h2>
            </div>
          </div>
        </section>
        <HistorySection />
        <VisionMission />
        <ProvostsChronology />
        <DepartmentsSection />
        <WhyChooseUs />
        <DownloadsSection />
        <AdmissionCTA />
      </main>
      <SiteFooter />
    </>
  )
}
