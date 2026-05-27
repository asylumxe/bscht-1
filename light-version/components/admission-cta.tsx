"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AdmissionCTA() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden py-24 lg:py-32" aria-label="Admission call to action">
      <Image
        src="/images/admission-cta.jpg"
        alt="Landing page image 9 - Panoramic view of BSCHT campus at golden hour"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary/85" />

      <div className={`relative z-10 mx-auto max-w-7xl px-4 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <span className="mb-4 inline-block rounded-full bg-secondary/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
          Admissions Open
        </span>
        <h2 className="mb-4 font-serif text-3xl font-bold text-primary-foreground lg:text-5xl text-balance">
          2025/2026 Admission Session is On!
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
          Start your journey towards a rewarding career in healthcare. Applications are now open for all our
          Certificate, Diploma, and HND programs.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90">
            <Link href="/admissions">
              Admission Guidelines
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground font-semibold backdrop-blur-sm hover:bg-primary-foreground/20 hover:text-primary-foreground">
            <a href="https://bscht.edu.ng/portal" target="_blank" rel="noopener noreferrer">
              Apply on Portal
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
