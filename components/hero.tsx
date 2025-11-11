"use client"

import Image from "next/image"

export default function Hero() {
  return (
    <section className="pt-20 lg:pt-32 pb-16 px-6 lg:pl-32 lg:pr-32">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl">
        <div className="flex-1">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-pretty">Good afternoon</h2>
          <p className="text-lg text-foreground/70 leading-relaxed mb-8 text-pretty">
            I'm a passionate <span className="text-accent font-semibold">Digital Marketing Specialist</span> with deep
            expertise in strategic marketing, community management, and content creation. My approach combines
            human-centered leadership with measurable results.
          </p>
          <button className="px-6 py-2 bg-accent text-primary rounded-full font-medium hover:bg-accent/90 transition-colors">
            Get in Touch
          </button>
        </div>

        <div className="flex-shrink-0">
          <div className="relative w-48 h-64 rounded-lg overflow-hidden border border-border shadow-lg">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-XL5cPQduHZ4x7kRQiPYAAsUg7spJeO.jpeg"
              alt="Amine El Hafsi"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
