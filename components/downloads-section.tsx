'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, FileText, BookOpen, Calendar, ClipboardList, GraduationCap, FileCheck } from 'lucide-react'

const downloads = [
  { 
    title: 'Academic Calendar', 
    description: 'Download the current academic calendar for important dates and deadlines',
    icon: Calendar
  },
  { 
    title: 'Student Handbook', 
    description: 'Access our comprehensive student handbook covering policies and procedures',
    icon: BookOpen
  },
  { 
    title: 'Program Guides', 
    description: 'Detailed guides for each of our academic programs',
    icon: GraduationCap
  },
  { 
    title: 'Application Form', 
    description: 'Official BSCHT application form for prospective students',
    icon: ClipboardList
  },
  { 
    title: 'Transcript Request', 
    description: 'Form to request official academic transcripts',
    icon: FileText
  },
  { 
    title: 'Medical Clearance', 
    description: 'Medical assessment form for student health records',
    icon: FileCheck
  },
]

export function DownloadsSection() {
  return (
    <section id="downloads" className="py-16 lg:py-24 bg-muted/50 scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
            Resources
          </span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
            Important Downloads
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Access essential documents and forms to support your academic journey at BSCHT
          </p>
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((item) => {
            const IconComponent = item.icon
            return (
              <Card key={item.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {item.description}
                  </p>
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
