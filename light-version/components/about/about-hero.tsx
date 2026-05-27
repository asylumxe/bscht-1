import Image from "next/image"

export function AboutHero() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" aria-label="About page hero">
      <Image
        src="/images/about-history.jpg"
        alt="About page hero image 1 - Historic view of BSCHT institution campus"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
        <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
          About BSCHT
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
          A legacy of excellence in health education and manpower development since 2004.
        </p>
        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-secondary" />
      </div>
    </section>
  )
}
