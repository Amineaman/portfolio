"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

interface HeaderProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: "about", label: "ABOUT" },
    { href: "experience", label: "EXPERIENCE" },
    { href: "skills", label: "SKILLS" },
    { href: "contact", label: "CONTACT" },
  ]

  const handleClick = (section: string) => {
    setActiveSection(section)
    setIsOpen(false)
    
    // Scroll to the section
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button className="fixed top-6 left-6 z-50 lg:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X className="w-6 h-6 text-accent bg-gray-500 opacity-50" /> : <Menu className="w-6 h-6 text-accent bg-gray-500" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-border flex flex-col justify-between p-8 transition-transform duration-300 z-40 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <h1 className="text-2xl font-bold text-accent mb-2">Amine El Hafsi</h1>
          <p className="text-sm text-sidebar-foreground/70 mb-12">Digital Marketing Specialist</p>

          <nav className="space-y-8">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={`block text-sm font-medium transition-colors relative pb-2 cursor-pointer ${
                  activeSection === link.href ? "text-accent" : "text-sidebar-foreground/60 hover:text-accent"
                }`}
              >
                {link.label}
                {activeSection === link.href && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="text-xs text-sidebar-foreground/50">
          <p>📍 Casablanca, Morocco</p>
          <p>+212 6 07 37 14 63</p>
        </div>
      </aside>
    </>
  )
}
