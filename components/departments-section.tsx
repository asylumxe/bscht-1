"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const departments = [
  {
    name: "Community Health",
    slug: "community-health",
    image: "/images/slide2.jpg",
    alt: "Landing page image 5 - Community health outreach scene with healthcare workers",
    description: "Training community health extension workers and officers to deliver primary healthcare services across rural and urban communities.",
  },
  {
    name: "Environmental Health",
    slug: "environmental-health",
    image: "/images/dept-environmental-health.jpg",
    alt: "Landing page image 6 - Environmental health inspection and water testing laboratory",
    description: "Preparing environmental health technicians to address public health challenges through sanitation, disease control, and environmental monitoring.",
  },
  {
    name: "Medical Lab Technology",
    slug: "medical-lab",
    image: "/images/dept-medical-lab.jpg",
    alt: "Landing page image 7 - Medical laboratory technology with microscope and specimen testing",
    description: "Equipping students with laboratory diagnostic skills essential for disease detection, treatment monitoring, and medical research.",
  },
  {
    name: "Pharmacy Technology",
    slug: "pharmacy",
    image: "/images/dept-pharmacy.jpg",
    alt: "Landing page image 8 - Pharmacy technology with pharmacist organizing medications",
    description: "Producing skilled pharmacy technicians who can effectively assist in the dispensing and management of pharmaceutical products.",
  },
]

export function DepartmentsSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-20 lg:py-28" aria-label="Our departments">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className={`mb-16 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
            Our Departments
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Accredited Programs for Successful Careers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We offer a wide range of accredited programs designed to prepare students for successful careers in the
            health sector.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-secondary" />
        </div>

        {/* Department Cards - Flex Wrap */}
        <div className="flex flex-wrap gap-6 justify-center">
          {departments.map((dept, i) => (
            <Link
              key={dept.slug}
              href={`/academics#${dept.slug}`}
              className={`group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:border-primary/20 hover:shadow-xl flex-1 min-w-[280px] max-w-[400px] ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={dept.image}
                  alt={dept.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 font-serif text-xl font-bold text-card md:text-2xl">
                  {dept.name}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{dept.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-secondary">
                  Explore Program
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View All Programs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
