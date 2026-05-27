"use client"

import { useEffect, useRef, useState } from "react"
import { Eye, Target } from "lucide-react"

export function VisionMission() {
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
    <section ref={ref} id="vision" className="py-20 lg:py-28 scroll-mt-28" aria-label="Vision and Mission">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Vision */}
          <div
            className={`rounded-xl border border-border bg-card p-8 lg:p-10 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Eye className="h-7 w-7" />
            </div>
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Vision Statement</h2>
            <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
              To be a public health problem solver in the provision of technically skilled middle health manpower
              for Nigeria and globally competitive health policy formulation.
            </p>
          </div>

          {/* Mission */}
          <div
            className={`rounded-xl border border-border bg-card p-8 lg:p-10 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/20 text-secondary">
              <Target className="h-7 w-7" />
            </div>
            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">Mission Statement</h2>
            <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
              To provide opportunities of qualitative health and technological education in serene and conducive
              learning environment to all eligible Nigerians.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
