const provosts = [
  {
    name: "Pioneer Provost",
    period: "2000 - 2005",
    description: "Established the foundational structures and academic programmes of the College.",
  },
  {
    name: "Second Provost",
    period: "2005 - 2010",
    description: "Expanded departmental offerings and strengthened accreditation standards.",
  },
  {
    name: "Third Provost",
    period: "2010 - 2015",
    description: "Oversaw significant infrastructure development and staff capacity building.",
  },
  {
    name: "Fourth Provost",
    period: "2015 - 2020",
    description: "Advanced institutional partnerships and modernized academic curricula.",
  },
  {
    name: "Current Provost",
    period: "2020 - Present",
    description: "Leading the digital transformation, campus expansion, and renewed accreditation efforts.",
  },
]

export function ProvostsChronology() {
  return (
    <section id="provosts-timeline" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
            Timeline
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Chronology of Provosts
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A succession of visionary leaders who have guided the College since its establishment.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary/20" />
            {provosts.map((provost, index) => (
              <div
                key={provost.period}
                className={`relative flex items-start gap-6 mb-10 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 mt-1" />
                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="text-xs font-semibold text-primary mb-1 tracking-wider uppercase">
                      {provost.period}
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{provost.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{provost.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
