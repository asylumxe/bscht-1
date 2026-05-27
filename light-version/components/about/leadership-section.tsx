import Image from "next/image"

const leaders = [
  {
    name: "Provost",
    title: "The Provost",
    image: "/images/provost-placeholder.jpg",
    alt: "About page image 1 – Portrait of the current Provost of BSCHT",
    description:
      "The Provost is the Chief Executive and Academic Head of the College, responsible for the overall administration, academic programmes, and strategic direction of the institution.",
  },
  {
    name: "Registrar",
    title: "The Registrar",
    image: "/images/leadership-registrar.jpg",
    alt: "About page image 2 – Portrait of the Registrar of BSCHT",
    description:
      "The Registrar is the Chief Administrative Officer of the College, responsible for the day-to-day administrative operations, student records, and secretariat functions.",
  },
]

export function LeadershipSection() {
  return (
    <section id="leadership" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
            Leadership
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Our Principal Officers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The College is headed by experienced and dedicated leaders who are committed to academic excellence 
            and the holistic development of students.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {leaders.map((leader) => (
            <div
              key={leader.title}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.alt}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-1">
                  {leader.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {leader.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
