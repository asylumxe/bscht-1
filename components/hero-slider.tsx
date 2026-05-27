"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "/images/slide1.jpeg",
    alt: "Landing page hero image 1 - BSCHT campus aerial view of main academic building",
    title: "Welcome to BYCOHTECH",
    subtitle: "Excellence in Health Education & Research",
    cta: { label: "Apply Now", href: "/apply" },
    ctaSecondary: { label: "Explore Programs", href: "/academics" },
  },
  {
    image: "/images/slide3 alt.jpeg",
    alt: "Landing page hero image 2 - Students working in the modern medical laboratory",
    title: "Well Equiped Facilities",
    subtitle: "Training with high-end equipment and experienced faculty",
    cta: { label: "Our Departments", href: "/academics" },
    ctaSecondary: { label: "Learn More", href: "/#history" },
  },
  {
    image: "/images/slide3.jpg",
    alt: "Landing page hero image 3 - Graduation ceremony with students celebrating",
    title: "Building Future Leaders",
    subtitle: "Join the next generation of health professionals",
    cta: { label: "Apply Now", href: "/apply" },
    ctaSecondary: { label: "Our Leadership", href: "/leadership" },
  },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const slide = slides[current]

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden lg:h-[85vh]" aria-label="Hero slideshow">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.alt}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/75 via-foreground/50 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4">
        <div className="max-w-2xl" key={current}>
          <span className="mb-4 inline-block rounded-full bg-secondary/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-foreground animate-fade-in-up">
            Bayelsa State College of Health Technology
          </span>
          <h1 className="mb-4 font-serif text-4xl font-bold leading-tight text-card md:text-5xl lg:text-6xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {slide.title}
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-card/90 md:text-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {slide.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90">
              <Link href={slide.cta.href}>{slide.cta.label}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-card/30 bg-card/10 text-card font-semibold backdrop-blur-sm hover:bg-card/20 hover:text-card">
              <Link href={slide.ctaSecondary.href}>{slide.ctaSecondary.label}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-card/20 text-card backdrop-blur-sm transition-colors hover:bg-card/40"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-secondary" : "w-2.5 bg-card/40"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-card/20 text-card backdrop-blur-sm transition-colors hover:bg-card/40"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}
