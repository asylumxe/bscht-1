"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, FlaskConical, TreePine, Award, Users, BookOpen, Stethoscope } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Academic Excellence",
    description:
      "Our programs are accredited and designed to meet international standards, ensuring our graduates are competitive globally.",
  },
  {
    icon: FlaskConical,
    title: "Practical Training",
    description:
      "We emphasize hands-on experience with modern laboratories and clinical attachments to prepare students for the real world.",
  },
  {
    icon: TreePine,
    title: "Serene Environment",
    description:
      "Located in a peaceful and secure environment in Otuogidi, Ogbia, conducive for learning and research.",
  },
]

const stats = [
  { value: "20+", label: "Years of Excellence" },
  { value: "15K+", label: "Graduates" },
  { value: "30+", label: "Programs" },
  { value: "100+", label: "Expert Staff" },
]

export function WhyChooseUs() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-muted py-20 lg:py-28" aria-label="Why choose BSCHT">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className={`mb-16 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
            Why Choose BSCHT?
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Shaping the Future of Healthcare in Nigeria
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-secondary" />
        </div>

        {/* Features */}
        <div className="mb-20 grid gap-8 md:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`group rounded-xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/20 hover:shadow-lg ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-500 ${
                visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <p className="font-serif text-4xl font-bold text-primary lg:text-5xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
