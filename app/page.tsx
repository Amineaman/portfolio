"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import Contact from "@/components/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 lg:ml-64">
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
