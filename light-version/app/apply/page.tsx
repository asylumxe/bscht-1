"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft, ArrowRight, CheckCircle, ChevronRight, FileText, GraduationCap,
  Upload, User, CreditCard, ClipboardCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const steps = [
  { label: "Personal Info", icon: User },
  { label: "Academic Records", icon: GraduationCap },
  { label: "Programme Choice", icon: FileText },
  { label: "Documents", icon: Upload },
  { label: "Review & Submit", icon: ClipboardCheck },
]

const departments = [
  "Community Health",
  "Environmental Health Technology",
  "Medical Laboratory Technology",
  "Pharmacy Technology",
  "Health Information Management",
  "Public Health Nursing",
  "Dental Health Technology",
]

const programmes = [
  "ND (National Diploma)",
  "HND (Higher National Diploma)",
  "Certificate Programme",
]

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1))
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-30">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-serif font-bold text-sm">
              B
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-foreground leading-tight">BYCOHTECH</p>
              <p className="text-[10px] text-muted-foreground leading-tight">Online Application</p>
            </div>
          </Link>
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Back to Website
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-2">
            Application for Admission
          </h1>
          <p className="text-muted-foreground text-sm">
            2025/2026 Academic Session - Complete all steps to submit your application
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            {steps.map((step, i) => (
              <div key={step.label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => setCurrentStep(i)}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all",
                      i < currentStep
                        ? "border-primary bg-primary text-primary-foreground"
                        : i === currentStep
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground"
                    )}
                    aria-label={`Step ${i + 1}: ${step.label}`}
                  >
                    {i < currentStep ? <CheckCircle className="h-5 w-5" /> : <step.icon className="h-4 w-4" />}
                  </button>
                  <span className={cn(
                    "mt-2 text-[10px] font-medium text-center hidden sm:block",
                    i <= currentStep ? "text-primary" : "text-muted-foreground"
                  )}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={cn(
                    "h-0.5 flex-1 mx-2 rounded-full transition-colors",
                    i < currentStep ? "bg-primary" : "bg-border"
                  )} />
                )}
              </div>
            ))}
          </div>
          {/* Mobile step label */}
          <p className="text-center text-sm font-medium text-primary mt-3 sm:hidden">
            Step {currentStep + 1}: {steps[currentStep].label}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 shadow-sm">
          {currentStep === 0 && <PersonalInfoStep />}
          {currentStep === 1 && <AcademicRecordsStep />}
          {currentStep === 2 && <ProgrammeChoiceStep />}
          {currentStep === 3 && <DocumentsStep />}
          {currentStep === 4 && <ReviewStep />}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button onClick={nextStep} className="bg-primary text-primary-foreground font-semibold hover:bg-primary/90 gap-2">
                Next Step <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button className="bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 gap-2">
                <ClipboardCheck className="h-4 w-4" /> Submit Application
              </Button>
            )}
          </div>
        </div>

        {/* Help */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Need help? Contact the Admissions Office at{" "}
            <a href="mailto:registrar@bscht.edu.ng" className="text-primary hover:underline">registrar@bscht.edu.ng</a>
            {" "}or call{" "}
            <a href="tel:+2348037048093" className="text-primary hover:underline">+234 803 704 8093</a>
          </p>
        </div>
      </div>
    </div>
  )
}

function PersonalInfoStep() {
  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-1">Personal Information</h2>
      <p className="text-sm text-muted-foreground mb-6">Please provide your personal details accurately.</p>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="apply-surname" className="block text-sm font-medium text-foreground mb-1.5">Surname *</label>
            <input type="text" id="apply-surname" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter surname" />
          </div>
          <div>
            <label htmlFor="apply-firstname" className="block text-sm font-medium text-foreground mb-1.5">First Name *</label>
            <input type="text" id="apply-firstname" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter first name" />
          </div>
          <div>
            <label htmlFor="apply-middlename" className="block text-sm font-medium text-foreground mb-1.5">Middle Name</label>
            <input type="text" id="apply-middlename" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter middle name" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="apply-dob" className="block text-sm font-medium text-foreground mb-1.5">Date of Birth *</label>
            <input type="date" id="apply-dob" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label htmlFor="apply-gender" className="block text-sm font-medium text-foreground mb-1.5">Gender *</label>
            <select id="apply-gender" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="apply-email" className="block text-sm font-medium text-foreground mb-1.5">Email Address *</label>
            <input type="email" id="apply-email" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="apply-phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number *</label>
            <input type="tel" id="apply-phone" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="+234 800 000 0000" />
          </div>
        </div>

        <div>
          <label htmlFor="apply-address" className="block text-sm font-medium text-foreground mb-1.5">Contact Address *</label>
          <textarea id="apply-address" rows={3} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Enter your contact address" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="apply-state" className="block text-sm font-medium text-foreground mb-1.5">State of Origin *</label>
            <input type="text" id="apply-state" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. Bayelsa" />
          </div>
          <div>
            <label htmlFor="apply-lga" className="block text-sm font-medium text-foreground mb-1.5">LGA *</label>
            <input type="text" id="apply-lga" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. Ogbia" />
          </div>
          <div>
            <label htmlFor="apply-nationality" className="block text-sm font-medium text-foreground mb-1.5">Nationality *</label>
            <input type="text" id="apply-nationality" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Nigerian" defaultValue="Nigerian" />
          </div>
        </div>
      </div>
    </div>
  )
}

function AcademicRecordsStep() {
  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-1">Academic Records</h2>
      <p className="text-sm text-muted-foreground mb-6">Enter your O'Level results (WASSCE/NECO/GCE).</p>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="exam-type" className="block text-sm font-medium text-foreground mb-1.5">Examination Type *</label>
            <select id="exam-type" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">Select exam type</option>
              <option value="wassce">WASSCE</option>
              <option value="neco">NECO</option>
              <option value="gce">GCE O'Level</option>
              <option value="nabteb">NABTEB</option>
            </select>
          </div>
          <div>
            <label htmlFor="exam-year" className="block text-sm font-medium text-foreground mb-1.5">Year of Examination *</label>
            <input type="text" id="exam-year" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. 2023" />
          </div>
        </div>

        <div>
          <label htmlFor="exam-number" className="block text-sm font-medium text-foreground mb-1.5">Examination Number *</label>
          <input type="text" id="exam-number" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter examination number" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Subject Grades (Minimum 5 subjects including English and Maths)</h3>
          <div className="space-y-3">
            {["English Language", "Mathematics", "Biology", "Chemistry", "Physics"].map((subject) => (
              <div key={subject} className="flex items-center gap-4">
                <label className="w-40 text-sm text-foreground flex-shrink-0">{subject}</label>
                <select className="flex-1 rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" aria-label={`Grade for ${subject}`}>
                  <option value="">Select grade</option>
                  <option value="A1">A1</option>
                  <option value="B2">B2</option>
                  <option value="B3">B3</option>
                  <option value="C4">C4</option>
                  <option value="C5">C5</option>
                  <option value="C6">C6</option>
                  <option value="D7">D7</option>
                  <option value="E8">E8</option>
                  <option value="F9">F9</option>
                </select>
              </div>
            ))}

            {/* Additional subjects */}
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3">Additional Subjects (optional)</p>
              {["Additional Subject 1", "Additional Subject 2", "Additional Subject 3"].map((subject) => (
                <div key={subject} className="flex items-center gap-4 mb-3">
                  <input type="text" className="w-40 flex-shrink-0 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Subject name" aria-label={subject} />
                  <select className="flex-1 rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" aria-label={`Grade for ${subject}`}>
                    <option value="">Grade</option>
                    <option value="A1">A1</option>
                    <option value="B2">B2</option>
                    <option value="B3">B3</option>
                    <option value="C4">C4</option>
                    <option value="C5">C5</option>
                    <option value="C6">C6</option>
                    <option value="D7">D7</option>
                    <option value="E8">E8</option>
                    <option value="F9">F9</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgrammeChoiceStep() {
  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-1">Programme Choice</h2>
      <p className="text-sm text-muted-foreground mb-6">Select your preferred department and programme.</p>

      <div className="space-y-5">
        <div>
          <label htmlFor="programme-type" className="block text-sm font-medium text-foreground mb-1.5">Programme Type *</label>
          <select id="programme-type" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="">Select programme type</option>
            {programmes.map((prog) => (
              <option key={prog} value={prog}>{prog}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="first-choice" className="block text-sm font-medium text-foreground mb-1.5">First Choice Department *</label>
          <select id="first-choice" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="">Select department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="second-choice" className="block text-sm font-medium text-foreground mb-1.5">Second Choice Department *</label>
          <select id="second-choice" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="">Select department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="bg-muted/50 border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3">Entry Requirements Reminder</h3>
          <ul className="space-y-2">
            {[
              "Five (5) credits at not more than two sittings in WASSCE/NECO/GCE",
              "Must include English Language, Mathematics, and Biology",
              "Chemistry and Physics are required for most departments",
              "Direct entry candidates must have relevant ND/NCE certificates",
            ].map((req) => (
              <li key={req} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                {req}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function DocumentsStep() {
  const documents = [
    { label: "Passport Photograph", description: "Recent passport-sized photo (white background, max 500KB)", required: true },
    { label: "O'Level Result (First Sitting)", description: "WASSCE/NECO/GCE result statement or certificate", required: true },
    { label: "O'Level Result (Second Sitting)", description: "If applicable, upload second sitting result", required: false },
    { label: "Birth Certificate / Declaration of Age", description: "Official birth certificate or sworn affidavit", required: true },
    { label: "Local Government Identification", description: "Certificate of origin from your LGA", required: true },
    { label: "Previous Academic Certificate", description: "For HND applicants - ND certificate or statement of result", required: false },
  ]

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-1">Upload Documents</h2>
      <p className="text-sm text-muted-foreground mb-6">Upload all required documents. Accepted formats: PDF, JPG, PNG (Max 2MB each).</p>

      <div className="space-y-4">
        {documents.map((doc) => (
          <div key={doc.label} className="border border-border rounded-xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{doc.label}</h3>
                  {doc.required && <span className="text-[10px] font-bold text-destructive">REQUIRED</span>}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{doc.description}</p>
              </div>
              <label className="flex-shrink-0 cursor-pointer">
                <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  <Upload className="h-4 w-4" />
                  Upload
                </div>
                <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" aria-label={`Upload ${doc.label}`} />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReviewStep() {
  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-foreground mb-1">Review Your Application</h2>
      <p className="text-sm text-muted-foreground mb-6">Please verify all information before submitting.</p>

      <div className="space-y-6">
        {/* Summary Sections */}
        {[
          {
            title: "Personal Information",
            items: [
              { label: "Full Name", value: "--- --- ---" },
              { label: "Date of Birth", value: "---" },
              { label: "Gender", value: "---" },
              { label: "Email", value: "---" },
              { label: "Phone", value: "---" },
              { label: "State of Origin", value: "---" },
              { label: "LGA", value: "---" },
            ],
          },
          {
            title: "Academic Records",
            items: [
              { label: "Exam Type", value: "---" },
              { label: "Year", value: "---" },
              { label: "Exam Number", value: "---" },
            ],
          },
          {
            title: "Programme Choice",
            items: [
              { label: "Programme Type", value: "---" },
              { label: "First Choice", value: "---" },
              { label: "Second Choice", value: "---" },
            ],
          },
        ].map((section) => (
          <div key={section.title} className="border border-border rounded-xl p-5">
            <h3 className="font-semibold text-foreground text-sm mb-3">{section.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {section.items.map((item) => (
                <div key={item.label} className="flex justify-between text-sm py-1.5">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-secondary/10 border border-secondary/30 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <CreditCard className="h-5 w-5 text-secondary-foreground flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">Application Fee Payment</h3>
              <p className="text-xs text-muted-foreground mb-3">
                An application processing fee is required to complete your submission. You will be redirected to make payment after clicking submit.
              </p>
              <p className="text-lg font-bold text-foreground font-serif">Application Fee: N5,000.00</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <input type="checkbox" id="apply-terms" className="mt-1 h-4 w-4 rounded accent-primary" />
          <label htmlFor="apply-terms" className="text-sm text-muted-foreground">
            I hereby declare that the information provided in this application is true and accurate to the best of my knowledge. I understand that providing false information may result in disqualification or dismissal.
          </label>
        </div>
      </div>
    </div>
  )
}
