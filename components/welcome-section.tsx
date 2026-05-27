"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function WelcomeSection() {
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
    <section ref={ref} id="welcome" className="py-20 lg:py-28 scroll-mt-28" aria-label="Welcome message from the Provost">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/provost.jpg"
                alt="Landing page image 4 - Portrait of Prof. Ogoun Timipa Richard, Provost of BSCHT"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-secondary/20" />
          </div>

          {/* Text */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
              Welcome Message
            </span>
            <h2 className="mb-2 font-serif text-3xl font-bold text-foreground lg:text-4xl">
              From the Desk of the Provost
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-secondary" />

            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
              <p>
                We are thrilled to welcome you to Bayelsa State College of Health Technology, Otuogidi where excellence 
                in education meets innovation in healthcare. Here, we are dedicated to equipping future health professionals 
                with the knowledge, skills, and compassion needed to make a real difference in the world.
              </p>
              <p>
                At BYCOHTECH, you&apos;re not just a student—you&apos;re part of a vibrant community committed to improving 
                lives through science, care, and service. Whether you&apos;re beginning your journey or advancing your career, 
                we&apos;re here to support you every step of the way.
              </p>
              <p>
                Our institution is dedicated to providing opportunities for qualitative health and technological education 
                in a serene and conducive learning environment to all eligible Nigerians. We take pride in our experienced 
                faculty, state-of-the-art laboratories, and commitment to producing competent, skilled, and ethical health 
                professionals.
              </p>
              <p>
                Together, let&apos;s shape the future of health. Join us as we continue to push the boundaries of knowledge 
                and service in healthcare education.
              </p>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <p className="font-serif text-lg font-semibold text-foreground">Prof. Ogoun Timipa Richard</p>
              <p className="text-sm text-primary">Provost, BSCHT</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
