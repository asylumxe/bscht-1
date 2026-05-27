const councilMembers = [
  { role: "Chairman", description: "Appointed by the State Governor to provide strategic oversight of the College." },
  { role: "Provost (Member)", description: "Serves as a member of the Council and reports on academic and administrative affairs." },
  { role: "Representatives of the Ministry of Health", description: "Represent the interest of the State Ministry of Health in College governance." },
  { role: "Representatives of the Ministry of Education", description: "Ensure alignment of the College's programmes with state education policies." },
  { role: "Staff Representatives", description: "Elected representatives of the academic and non-academic staff." },
  { role: "Student Representative", description: "Elected student representative who voices student concerns and interests." },
  { role: "Community Representatives", description: "Representatives from the host community and stakeholders." },
]

export function GoverningCouncil() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
            Governance
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Governing Council
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The Governing Council is the highest decision-making body of the College, responsible for 
            policy formulation, financial oversight, and strategic planning.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {councilMembers.map((member) => (
            <div
              key={member.role}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-sm">
                  {member.role.charAt(0)}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{member.role}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
