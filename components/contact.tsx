"use client"

import { Mail, Phone, Linkedin, Instagram, Facebook } from "lucide-react"

export default function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "amineelhafsi@email.com",
      href: "mailto:amineelhafsi@email.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+212 6 07 37 14 63",
      href: "tel:+212607371463",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/amine-el-hafsi",
      href: "https://linkedin.com/in/amine-el-hafsi",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@hafssiamine",
      href: "https://instagram.com/hafssiamine",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "amine.hafssi",
      href: "https://facebook.com/amine.hafssi",
    },
  ]

  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold mb-6 text-accent">Let's Connect</h2>
        <p className="text-foreground/70 mb-12 text-pretty">
          I'm always interested in discussing digital marketing opportunities, collaborative projects, or just exploring
          innovative ideas. Feel free to reach out!
        </p>

        <div className="space-y-4">
          {contacts.map((contact) => {
            const Icon = contact.icon
            return (
              <a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent hover:bg-card/80 transition-all group"
              >
                <Icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm text-foreground/60">{contact.label}</p>
                  <p className="font-medium text-foreground group-hover:text-accent transition-colors">
                    {contact.value}
                  </p>
                </div>
              </a>
            )
          })}
        </div>

        <div className="mt-12 p-6 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-sm text-foreground/70 italic">
            💡 <span className="text-accent font-semibold">"Adopte une vision tournée vers l'avenir."</span> — My
            guiding principle
          </p>
        </div>
      </div>
    </section>
  )
}
