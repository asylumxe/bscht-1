import Image from "next/image"

export function HistorySection() {
  return (
    <section id="history" className="py-16 lg:py-24 bg-background scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-secondary-foreground bg-secondary/30 px-3 py-1 rounded-full mb-4">
              Our History
            </span>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 text-balance">
              A Legacy of Excellence in Health Education
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Bayelsa State College of Health Technology, Otuogidi, Ogbia Local Government Area, was established by 
                the Bayelsa State Government through an Edict (now Law) in 2000. The college was established to train 
                middle-level health manpower for the state and the nation at large.
              </p>
              <p>
                The College started as the Rivers State College of Health Technology, Otuogidi, before it was inherited by 
                Bayelsa State upon its creation in 1996 from the old Rivers State. Over the years, the institution has 
                grown from a modest beginning to become one of the leading colleges of health technology in the Niger 
                Delta region.
              </p>
              <p>
                Since its establishment, the College has continued to evolve, expanding its academic programmes, 
                infrastructure, and partnerships to meet the growing demands of the healthcare sector. The institution 
                is committed to producing competent, skilled, and ethical health professionals who contribute to the 
                development of the healthcare system in Nigeria and beyond.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/about-history.jpg"
                alt="Landing page image 8 – Historic view of BSCHT campus building and grounds"
                width={600}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold font-serif">2000</div>
              <div className="text-sm opacity-90">Year Established</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
