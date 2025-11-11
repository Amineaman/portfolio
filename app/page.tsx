"use client"

import { useState, useRef } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import Contact from "@/components/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const mainRef = useRef<HTMLDivElement>(null)

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Header activeSection={activeSection} setActiveSection={handleSectionChange} />
      <main ref={mainRef} className="flex-1 lg:ml-64 overflow-y-auto">
        <Hero />
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {activeSection === "about" && <About />}
          {activeSection === "experience" && <Experience />}
          {activeSection === "skills" && <Skills />}
          {activeSection === "contact" && <Contact />}
        </div>
      </main>
    </div>
  )
}
