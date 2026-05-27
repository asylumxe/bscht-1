import { BookOpen, GraduationCap, Stethoscope, FlaskConical, Leaf, Pill, Users, HeartPulse } from "lucide-react"

const departments = [
  {
    name: "Community Health",
    icon: Users,
    description: "Training community health extension workers to deliver primary healthcare services.",
  },
  {
    name: "Environmental Health Technology",
    icon: Leaf,
    description: "Developing professionals in environmental sanitation, hygiene, and public health.",
  },
  {
    name: "Medical Laboratory Technology",
    icon: FlaskConical,
    description: "Training laboratory scientists in diagnostic and analytical techniques.",
  },
  {
    name: "Pharmacy Technology",
    icon: Pill,
    description: "Producing skilled pharmacy technicians for pharmaceutical care.",
  },
  {
    name: "Health Information Management",
    icon: BookOpen,
    description: "Training professionals in health records and information systems management.",
  },
  {
    name: "Public Health Nursing",
    icon: HeartPulse,
    description: "Preparing nurses for public health and community nursing practice.",
  },
  {
    name: "Dental Health Technology",
    icon: Stethoscope,
    description: "Training dental therapists and technicians for oral healthcare delivery.",
  },
  {
    name: "General Studies",
    icon: GraduationCap,
    description: "Providing foundational academic courses that support all health technology programmes.",
  },
]

export function AcademicStructure() {
  return (
    <section id="structure" className="py-16 lg:py-24 bg-background scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
            Academic Structure
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Our Departments
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The College operates through well-structured academic departments, each dedicated to specialized 
            areas of health technology education and training.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {departments.map((dept) => {
            const IconComponent = dept.icon
            return (
              <div
                key={dept.name}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex-1 min-w-[250px] max-w-[300px]"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{dept.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{dept.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
