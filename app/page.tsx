"use client"

import { useState, useRef, useEffect } from "react"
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
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "experience", "skills", "contact"]
      const scrollPosition = window.scrollY + 200 // offset for better detection

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Call once on mount

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Header activeSection={activeSection} setActiveSection={handleSectionChange} />
      <main ref={mainRef} className="flex-1 lg:ml-64 overflow-y-auto">
        <Hero />
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <About />
        <Experience />
        <Skills />
        <Contact />
        </div>
      </main>
    </div>
  )
}
