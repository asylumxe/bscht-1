"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"
import { Users, Award, Briefcase, GraduationCap, Building, UserCircle } from "lucide-react"

const governingCouncil = [
  { name: "(Mrs.) Victoria P. Denenu", position: "Chairman", profile: "Appointed by the State Governor to provide strategic oversight and leadership for the College's governance and policy direction.", image: "/images/council/council-chairman.jpg" },
  { name: "Ogoun Timipa Richard", position: "Provost", profile: "Serves as the Chief Executive and Academic Head, responsible for overall administration and strategic direction of the institution.", image: "/images/provost.jpg" },
  { name: "Kai Bolouzimo", position: "Registrar", profile: "Chief Administrative Officer responsible for day-to-day operations, student records, and secretariat functions of the College.", image: "/images/council/council-registrar.jpg" },
  { name: "(Mrs.) Inimotimi Kpou", position: "Member", profile: "Council member contributing to policy formulation and strategic decision-making for the institution.", image: "/images/council/council-member-female1.jpg" },
  { name: "Isaac Oworodo", position: "Member", profile: "Council member providing valuable input on governance matters and institutional development.", image: "/images/council/council-member-male1.jpg" },
  { name: "Walker Doubrapade", position: "Member", profile: "Council member participating in oversight responsibilities and policy development.", image: "/images/council/council-member-male2.jpg" },
  { name: "Mr Markson Ezekiel Gospel", position: "Member", profile: "Council member contributing expertise to the governance and development of the College.", image: "/images/council/council-member-male3.jpg" },
  { name: "Wisdom Sawyer Ebiye", position: "P.S MOH", profile: "Permanent Secretary, Ministry of Health - representing the state's health sector interests in College governance.", image: "/images/council/council-ps-health.jpg" },
  { name: "Ayi Clement", position: "Reps MOJ", profile: "Representative of the Ministry of Justice, ensuring legal compliance and advisory support.", image: "/images/council/council-rep-justice.jpg" },
  { name: "Simon-Peter Okene", position: "P.S MOE", profile: "Permanent Secretary, Ministry of Education - ensuring alignment with state education policies.", image: "/images/council/council-ps-education.jpg" },
  { name: "Akeuegbe Dressman E.", position: "Deputy Provost Administration", profile: "Assists the Provost in administrative matters and institutional management.", image: "/images/council/council-deputy-admin.jpg" },
  { name: "Orutugu Ayibatonye Lemmy", position: "Deputy Provost Academics", profile: "Assists the Provost in academic affairs, curriculum development, and quality assurance.", image: "/images/council/council-deputy-academics.jpg" },
  { name: "Odikeme David, E.", position: "Rep. Academic Board", profile: "Represents the Academic Board in Council deliberations and academic policy matters.", image: "/images/council/council-rep-academic.jpg" },
  { name: "Ebinyo Nathan", position: "Rep. College Congregation", profile: "Elected representative voicing the interests of the College congregation.", image: "/images/council/council-rep-congregation.jpg" },
  { name: "Degi Ekigbe", position: "Rep. MOENV", profile: "Representative of the Ministry of Environment in College governance.", image: "/images/council/council-rep-environment.jpg" },
]

const principalOfficers = [
  { title: "The Provost", name: "Ogoun Timipa Richard", profile: "Chief Executive and Academic Head of the College, responsible for overall administration, academic programmes, and strategic direction.", image: "/images/provost.jpg" },
  { title: "Deputy Provost Administration", name: "Akeuegbe Dressman E.", profile: "Assists the Provost in administrative operations, staff welfare, and institutional management.", image: "/images/leadership-deputy-admin.jpg" },
  { title: "Deputy Provost Academics", name: "Orutugu Ayibatonye Lemmy", profile: "Oversees academic affairs, curriculum development, quality assurance, and accreditation matters.", image: "/images/leadership-deputy-academics.jpg" },
  { title: "The Registrar", name: "Kai Bolouzimo", profile: "Chief Administrative Officer responsible for student records, examinations, and secretariat functions.", image: "/images/leadership-registrar.jpg" },
  { title: "The Bursar", name: "College Bursar", profile: "Chief Financial Officer managing the College's finances, budgets, and financial reporting.", image: "/images/leadership-bursar.jpg" },
  { title: "The Librarian", name: "College Librarian", profile: "Oversees library services, information resources, and academic support materials for students and staff.", image: "/images/leadership-librarian.jpg" },
  { title: "Dean of Student Affairs", name: "Adu Gilbert Joseph", profile: "Leads the Student Affairs Department, providing counseling, welfare services, and guidance to ensure holistic student development.", image: "/images/leadership-dean-affairs.jpg" },
]

const directors = [
  { name: "Mr. Stanley Okpanra", designation: "Director", department: "School of Public Health Sciences" },
  { name: "Mr. Ebifaghe Kaize Leghemo", designation: "Director", department: "School of Foundation Studies" },
  { name: "Dr. Ayaowei Idimie Terence", designation: "Director", department: "School of Allied Medical Sciences" },
  { name: "Dr. Ephraim-Emmanuel Benson C.", designation: "Director", department: "Academic Planning" },
  { name: "Mr. Diweni Dick", designation: "Director", department: "Research and Manpower Development" },
  { name: "Dr. Akpe Anthony Bibowei", designation: "Director", department: "Linkages" },
  { name: "Engr. Arogo Godpromise", designation: "Director", department: "Works" },
  { name: "Dr. Ogwo Joseph Chidiebere", designation: "Director", department: "Medical Services" },
  { name: "Mr. Ipigansi Wisdom Amos", designation: "Director", department: "ICT" },
  { name: "Mr. Ogon Popsy Tedie", designation: "Director", department: "Sports" },
  { name: "Mr. Titus Gideon Mudiem", designation: "Director", department: "SIWES" },
  { name: "Ebuete Ibim Yarwamara", designation: "Director", department: "Entrepreneur" },
]

const studentAffairsStaff = [
  { name: "Adu Gilbert Joseph", designation: "Dean", specialization: "English (Language option)" },
  { name: "Bestman Numotimi", designation: "Non-Academic", specialization: "Porter" },
  { name: "Obuma Bertha", designation: "Non-Academic", specialization: "Clerical" },
  { name: "Ogeh Prescillia", designation: "Non-Academic", specialization: "Public Administration" },
  { name: "Inipami Obiene", designation: "Non-Academic", specialization: "Porter" },
  { name: "Otis Itari Kopu", designation: "Non-Academic", specialization: "Porter (Female)" },
  { name: "Beredugo Festus Dumbe", designation: "Non-Academic", specialization: "Porter (Male)" },
  { name: "Ben Mildred", designation: "Non-Academic", specialization: "Porter (Female B)" },
  { name: "Adias Violet", designation: "Non-Academic", specialization: "Porter (Female B)" },
]

// Departmental data with descriptions and staff
const departments = [
  {
    id: "provost-office",
    name: "Office of the Provost",
    description: "The Office of the Provost is the highest administrative unit of the College, responsible for overall policy implementation, strategic planning, and institutional leadership.",
    head: { name: "Ogoun Timipa Richard", title: "Provost" },
    staff: [
      { name: "Mrs. Ebiere Thompson", title: "Personal Assistant to Provost" },
      { name: "Mr. Godwin Azubuike", title: "Administrative Officer" },
      { name: "Mrs. Patience Okonkwo", title: "Secretary" },
      { name: "Mr. Samuel Ebinimi", title: "Protocol Officer" },
      { name: "Miss Grace Alagoa", title: "Confidential Secretary" },
      { name: "Mr. Peter Inengite", title: "Office Assistant" },
    ]
  },
  {
    id: "registrar-office",
    name: "Office of the Registrar",
    description: "The Registrar's Office handles student admissions, academic records, examinations, and general administrative coordination across all departments.",
    head: { name: "Kai Bolouzimo", title: "Registrar" },
    staff: [
      { name: "Mr. Augustine Erekosima", title: "Deputy Registrar (Academic)" },
      { name: "Mrs. Roseline Agboji", title: "Deputy Registrar (Admin)" },
      { name: "Mr. Felix Okpara", title: "Principal Assistant Registrar" },
      { name: "Mrs. Comfort Odi", title: "Senior Assistant Registrar" },
      { name: "Mr. Emmanuel Tari", title: "Assistant Registrar (Admissions)" },
      { name: "Miss Joy Igali", title: "Administrative Assistant" },
    ]
  },
  {
    id: "bursary",
    name: "Bursary Department",
    description: "The Bursary is responsible for financial management, budgeting, accounting, salary administration, and all fiscal operations of the College.",
    head: { name: "College Bursar", title: "Bursar" },
    staff: [
      { name: "Mr. Kingsley Amadi", title: "Deputy Bursar" },
      { name: "Mrs. Florence Egbe", title: "Principal Accountant" },
      { name: "Mr. Daniel Azibapu", title: "Senior Accountant" },
      { name: "Miss Blessing Omoni", title: "Accountant I" },
      { name: "Mr. Victor Siasia", title: "Accountant II" },
      { name: "Mrs. Stella Orubebe", title: "Revenue Officer" },
    ]
  },
  {
    id: "academic-planning",
    name: "Academic Planning",
    description: "The Academic Planning Unit coordinates curriculum development, academic quality assurance, accreditation processes, and institutional research activities.",
    head: { name: "Dr. Ephraim-Emmanuel Benson C.", title: "Director" },
    staff: [
      { name: "Mr. Amos Timi", title: "Planning Officer" },
      { name: "Mrs. Rebecca Ogoni", title: "Quality Assurance Officer" },
      { name: "Mr. Christopher Ekine", title: "Data Analyst" },
      { name: "Miss Hannah Dikibo", title: "Academic Coordinator" },
      { name: "Mr. Godspower Agbaka", title: "Research Assistant" },
      { name: "Mrs. Victoria Sese", title: "Administrative Officer" },
    ]
  },
  {
    id: "library",
    name: "Library Department",
    description: "The College Library provides comprehensive information resources, research support, and academic materials to facilitate learning and scholarly activities.",
    head: { name: "College Librarian", title: "Chief Librarian" },
    staff: [
      { name: "Mrs. Agnes Odi", title: "Senior Librarian" },
      { name: "Mr. Francis Ebirien", title: "Systems Librarian" },
      { name: "Miss Deborah Obaro", title: "Reference Librarian" },
      { name: "Mr. Timothy Ogon", title: "Cataloguing Librarian" },
      { name: "Mrs. Janet Perekeme", title: "Circulation Officer" },
      { name: "Mr. Solomon Ogbointuwei", title: "Library Assistant" },
    ]
  },
  {
    id: "ict",
    name: "ICT Department",
    description: "The ICT Department manages the College's information technology infrastructure, networking, e-learning platforms, and digital services for students and staff.",
    head: { name: "Mr. Johnson", title: "Head of ICT" },
    staff: [
      { name: "Jackson Ebipamunu Michael", title: "Developer & ICT Support" },
      { name: "Mr. Benjamin Alagoa", title: "Network Administrator" },
      { name: "Miss Faith Ogundimu", title: "Systems Analyst" },
      { name: "Mr. David Igodo", title: "Database Administrator" },
      { name: "Mrs. Patience Amara", title: "IT Support Specialist" },
      { name: "Mr. Emmanuel Ogbia", title: "Web Developer" },
    ]
  },
  {
    id: "student-affairs",
    name: "Student Affairs",
    description: "The Student Affairs Department provides comprehensive support services including counseling, welfare, accommodation, and extracurricular activities for student development.",
    head: { name: "Adu Gilbert Joseph", title: "Dean of Student Affairs" },
    staff: [
      { name: "Bestman Numotimi", title: "Porter" },
      { name: "Obuma Bertha", title: "Clerical Officer" },
      { name: "Ogeh Prescillia", title: "Administrative Officer" },
      { name: "Inipami Obiene", title: "Porter" },
      { name: "Otis Itari Kopu", title: "Porter" },
      { name: "Beredugo Festus Dumbe", title: "Porter" },
    ]
  },
  {
    id: "works",
    name: "Works Department",
    description: "The Works Department is responsible for campus infrastructure maintenance, construction projects, facilities management, and utilities coordination.",
    head: { name: "Engr. Arogo Godpromise", title: "Director of Works" },
    staff: [
      { name: "Mr. Monday Igali", title: "Deputy Director (Civil)" },
      { name: "Engr. Kenneth Abeki", title: "Senior Engineer (Electrical)" },
      { name: "Mr. Patrick Owei", title: "Building Officer" },
      { name: "Mr. Collins Brisibe", title: "Maintenance Supervisor" },
      { name: "Mrs. Martha Egodo", title: "Administrative Assistant" },
      { name: "Mr. James Effiong", title: "Technician" },
    ]
  },
  {
    id: "medical-services",
    name: "Medical Services",
    description: "The Medical Services Department provides healthcare services to students and staff, including clinical care, health education, and emergency response.",
    head: { name: "Dr. Ogwo Joseph Chidiebere", title: "Director of Medical Services" },
    staff: [
      { name: "Dr. Sarah Edowi", title: "Medical Officer" },
      { name: "Nurse Esther Akpan", title: "Chief Nursing Officer" },
      { name: "Pharm. Michael Okon", title: "Pharmacist" },
      { name: "Mr. John Ogbotobo", title: "Laboratory Technician" },
      { name: "Mrs. Grace Emenike", title: "Health Records Officer" },
      { name: "Miss Charity Opuogulaya", title: "Nurse" },
    ]
  },
  {
    id: "security",
    name: "Security Department",
    description: "The Security Department ensures the safety and security of all members of the College community, assets, and facilities through vigilant surveillance and emergency response.",
    head: { name: "CSO Emmanuel Ogunleye", title: "Chief Security Officer" },
    staff: [
      { name: "Mr. Ibrahim Yusuf", title: "Deputy CSO" },
      { name: "Mr. Felix Opume", title: "Security Supervisor (Day)" },
      { name: "Mr. Anthony Onuoha", title: "Security Supervisor (Night)" },
      { name: "Mrs. Blessing Kanu", title: "Access Control Officer" },
      { name: "Mr. Samson Ekwere", title: "Security Officer" },
      { name: "Mr. Paul Oghenekaro", title: "Security Officer" },
    ]
  },
]

// School of Allied Medicine Departments
const alliedMedicineDepts = [
  {
    id: "dental-health-science",
    name: "Dental Health Science",
    description: "Training dental therapists and technicians for oral healthcare delivery and prevention.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
  {
    id: "himt",
    name: "Health Information Management Technology",
    description: "Preparing professionals in health records, information systems, and data management.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
  {
    id: "medical-laboratory-science",
    name: "Medical Laboratory Science",
    description: "Training laboratory scientists in diagnostic and analytical techniques for disease detection.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
  {
    id: "pharmacy-technician-science",
    name: "Pharmacy Technician Science",
    description: "Producing skilled pharmacy technicians for pharmaceutical product management and dispensing.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
]

// School of Public Health Departments
const publicHealthDepts = [
  {
    id: "community-health-science",
    name: "Community Health Science",
    description: "Training community health extension workers to deliver primary healthcare across communities.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
  {
    id: "environmental-health-science",
    name: "Environmental Health Science",
    description: "Developing professionals in environmental sanitation, hygiene, and public health protection.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
]

// School of Foundation Studies Departments
const foundationStudiesDepts = [
  {
    id: "medical-social-workers",
    name: "Medical Social Workers",
    description: "Training medical social workers to provide psychosocial support and welfare services.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
  {
    id: "general-studies",
    name: "General Studies",
    description: "Providing foundational academic courses supporting all health technology programmes.",
    staff: [
      { name: "[Demo]", title: "Head of Department" },
      { name: "[Demo]", title: "Senior Lecturer" },
      { name: "[Demo]", title: "Lecturer I" },
      { name: "[Demo]", title: "Lecturer II" },
      { name: "[Demo]", title: "Assistant Lecturer" },
      { name: "[Demo]", title: "Teaching Assistant" },
      { name: "[Demo]", title: "Technician" },
    ]
  },
]

export default function LeadershipPage() {
  const [activeDepartment, setActiveDepartment] = useState(departments[0].id)
  const currentDept = departments.find(d => d.id === activeDepartment) || departments[0]

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero Section */}
        <section className="relative bg-primary py-20 lg:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-4 text-balance">
              Leadership & Staff
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto leading-relaxed">
              Meet the dedicated leaders and staff committed to excellence in health education at BYCOHTECH.
            </p>
          </div>
        </section>

        {/* Governing Council */}
        <section id="governing-council" className="py-16 lg:py-24 bg-background scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <Users className="w-4 h-4" />
                Governance
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Current Governing Council Members
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The Governing Council is the highest decision-making body of the College, responsible for policy formulation, financial oversight, and strategic planning.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {governingCouncil.map((member) => (
                <div
                  key={member.name}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-56 overflow-hidden bg-muted">
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-serif font-bold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium text-sm mb-2">{member.position}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {member.profile}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principal Officers */}
        <section id="principal-officers" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <Award className="w-4 h-4" />
                Leadership
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Principal Officers of the College
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The College is headed by experienced and dedicated leaders committed to academic excellence and holistic development.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {principalOfficers.map((officer) => (
                <div
                  key={officer.title}
                  className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-56 overflow-hidden bg-muted">
                    <Image
                      src={officer.image}
                      alt={`Portrait of ${officer.name}, ${officer.title}`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-serif font-bold text-foreground mb-1">
                      {officer.title}
                    </h3>
                    <p className="text-primary font-medium text-sm mb-2">{officer.name}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {officer.profile}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Directorship */}
        <section id="directorship" className="py-16 lg:py-24 bg-background scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <Briefcase className="w-4 h-4" />
                Directors
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Directors of the College
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Our directors oversee various schools and specialized units, ensuring excellence in their respective domains.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full bg-card border border-border rounded-xl overflow-hidden">
                <thead className="bg-primary/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">S/N</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name of Staff</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Designation</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">School/Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {directors.map((director, index) => (
                    <tr key={director.name} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-muted-foreground">{index + 1}</td>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{director.name}</td>
                      <td className="px-6 py-4 text-sm text-primary">{director.designation}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{director.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Student Affairs */}
        <section id="student-affairs" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <GraduationCap className="w-4 h-4" />
                Student Affairs
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Student Affairs Department
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The Student Affairs Department, headed by the Dean, provides essential support services including counseling, welfare, and guidance to ensure all-round development and growth of students in line with the College&apos;s vision.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full bg-card border border-border rounded-xl overflow-hidden">
                <thead className="bg-primary/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">S/N</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name of Staff</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Designation</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Area of Specialization</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {studentAffairsStaff.map((staff, index) => (
                    <tr key={staff.name} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-muted-foreground">{index + 1}</td>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{staff.name}</td>
                      <td className="px-6 py-4 text-sm text-primary">{staff.designation}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{staff.specialization}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Heads of Departments/Units - Horizontal Button Layout */}
        <section id="departments" className="py-16 lg:py-24 bg-background scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <Building className="w-4 h-4" />
                Departments
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Departments & Units
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Explore our departments and their dedicated staff members.
              </p>
            </div>

            {/* Department Buttons - Horizontal Wrapping */}
            <div className="mb-8 flex flex-wrap gap-2 justify-center">
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setActiveDepartment(dept.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeDepartment === dept.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card border border-border text-foreground hover:bg-muted hover:border-primary/30"
                  }`}
                >
                  {dept.name}
                </button>
              ))}
            </div>

            {/* Department Content */}
            <div className="bg-card border border-border rounded-2xl p-6 lg:p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{currentDept.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{currentDept.description}</p>
              </div>

              {/* Head of Department */}
              <div className="mb-6 p-4 bg-primary/5 border border-primary/10 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCircle className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider">Head of Department</p>
                    <p className="font-semibold text-foreground text-lg">{currentDept.head.name}</p>
                    <p className="text-sm text-muted-foreground">{currentDept.head.title}</p>
                  </div>
                </div>
              </div>

              {/* Staff List */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Staff Members</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentDept.staff.map((staff, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-primary font-medium text-sm">
                        {staff.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{staff.name}</p>
                        <p className="text-xs text-muted-foreground">{staff.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* School of Allied Medicine */}
        <section id="school-allied-medicine" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
                <Building className="w-4 h-4" />
                Academic Schools
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                School of Allied Medicine
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The School of Allied Medicine provides comprehensive training in various allied health professions essential for delivering quality healthcare services.
              </p>
            </div>

            {/* Department Cards - Horizontal Wrapping */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {alliedMedicineDepts.map((dept) => (
                <div key={dept.id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  <h3 className="font-semibold text-foreground mb-2">{dept.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{dept.description}</p>
                  <div className="space-y-2">
                    {dept.staff.map((staff, idx) => (
                      <div key={idx} className="text-xs text-muted-foreground">
                        <p className="font-medium text-foreground">{staff.name}</p>
                        <p>{staff.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* School of Public Health */}
        <section id="school-public-health" className="py-16 lg:py-24 bg-background scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                School of Public Health
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The School of Public Health equips professionals to address population health challenges through disease prevention, health promotion, and environmental health management.
              </p>
            </div>

            {/* Department Cards - Horizontal Wrapping */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {publicHealthDepts.map((dept) => (
                <div key={dept.id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  <h3 className="font-semibold text-foreground mb-2">{dept.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{dept.description}</p>
                  <div className="space-y-2">
                    {dept.staff.map((staff, idx) => (
                      <div key={idx} className="text-xs text-muted-foreground">
                        <p className="font-medium text-foreground">{staff.name}</p>
                        <p>{staff.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* School of Foundation Studies */}
        <section id="school-foundation-studies" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                School of Foundation Studies
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The School of Foundation Studies provides essential academic foundations and general education that support all health technology programmes at the College.
              </p>
            </div>

            {/* Department Cards - Horizontal Wrapping */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {foundationStudiesDepts.map((dept) => (
                <div key={dept.id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  <h3 className="font-semibold text-foreground mb-2">{dept.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{dept.description}</p>
                  <div className="space-y-2">
                    {dept.staff.map((staff, idx) => (
                      <div key={idx} className="text-xs text-muted-foreground">
                        <p className="font-medium text-foreground">{staff.name}</p>
                        <p>{staff.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
