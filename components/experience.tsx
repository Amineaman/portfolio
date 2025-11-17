"use client"

export default function Experience() {
  const experiences = [
    {
      title: "Digital Training & Workshop Animation",
      domain: "Formation digitale",
      description:
        "Designed and delivered digital marketing workshops at a professional training center, creating engaging content and mentoring learners.",
      achievements: [
        "Content creation and course material development",
        "Workshop animation and learner mentorship",
        "Practical case studies and hands-on training",
      ],
    },
    {
      title: "Community Management & Team Coordination",
      domain: "Communication & gestion de groupe",
      description:
        "Led cross-platform community engagement across WhatsApp, Discord, and TikTok, creating cohesive team experiences.",
      achievements: [
        "Community strategy and engagement planning",
        "Multi-platform content coordination",
        "Team cohesion activities and communication",
      ],
    },
    {
      title: "Applied Learning Projects",
      domain: "Projets d'apprentissage appliqué",
      description:
        "Executed pilot projects integrating marketing, e-commerce, and content creation with real-world applications.",
      achievements: [
        "Marketing plan development and execution",
        "Visual content creation and branding",
        "Basic SEO implementation and optimization",
      ],
    },
    {
      title: "Community Initiatives & Social Impact",
      domain: "Activités associatives",
      description:
        "Contributed to local initiatives in Casablanca and Rabat focusing on youth support and community awareness.",
      achievements: ["Communication and event planning", "Logistics coordination", "Community engagement and outreach"],
    },
  ]

  return (
    <section id="experience" className="py-16 border-t border-border">
      <h2 className="text-3xl font-bold mb-12 text-accent">Experience</h2>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="border-l-2 border-accent pl-6 pb-8">
            <div className="mb-4">
              <p className="text-sm text-accent font-semibold">{exp.domain}</p>
              <h3 className="text-xl font-bold mt-1">{exp.title}</h3>
            </div>
            <p className="text-foreground/70 mb-4">{exp.description}</p>
            <ul className="space-y-2">
              {exp.achievements.map((achievement, idx) => (
                <li key={idx} className="text-sm text-foreground/60 flex items-start gap-3">
                  <span className="text-accent mt-1">→</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
