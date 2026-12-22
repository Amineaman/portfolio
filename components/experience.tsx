"use client"

import BenmamounGallery from "./benmamoun-gallery"

export default function Experience() {
  const experiences = [
    {
      id: "bijouterie-benmamoun",
      title: "Bijouterie Benmamoun",
      domain: "Catalogue mobile et contact WhatsApp",
      description:
        "I built and launched a mobile jewellery catalogue for Bijouterie Benmamoun. Shoppers can compare prices for individual pieces or a complete set, then ask about a specific item on WhatsApp.",
      achievements: [
        "Organised nine photos across three responsive product pages",
        "Prefilled WhatsApp enquiries with the name of the selected piece",
        "Configured the Netlify build and handed the site over to the owner",
      ],
      caseStudy: [
        {
          heading: "Le besoin",
          text: "Une cliente découvre une parure en argent 925. Peut-elle acheter la gourmette seule ? À quel prix ?",
        },
        {
          heading: "La solution",
          text: "Sur une même fiche, j’ai présenté les trois tarifs pour la chaîne, la gourmette et l’ensemble. Le bouton WhatsApp reprend le nom de la parure dans le message. La cliente peut alors préciser la finition souhaitée avant l’envoi.",
        },
        {
          heading: "La livraison",
          text: "J’ai intégré le catalogue avec React et TanStack, configuré la compilation pour Netlify et mis à jour l’icône du site. Le site a été mis en ligne et remis au propriétaire de la bijouterie.",
        },
      ],
    },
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
          <div key={index} id={exp.id} className="border-l-2 border-accent pl-6 pb-8">
            <div className="mb-4">
              <p className="text-sm text-accent font-semibold">{exp.domain}</p>
              <h3 className="text-xl font-bold mt-1">{exp.title}</h3>
            </div>
            {exp.id === "bijouterie-benmamoun" && <BenmamounGallery />}
            <p className="text-foreground/70 mb-4">{exp.description}</p>
            <ul className="space-y-2">
              {exp.achievements.map((achievement, idx) => (
                <li key={idx} className="text-sm text-foreground/60 flex items-start gap-3">
                  <span className="text-accent mt-1">→</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
            {exp.caseStudy && (
              <details lang="fr" className="mt-4">
                <summary className="w-fit cursor-pointer rounded py-3 text-sm font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                  Lire l’étude de cas en français
                </summary>
                <div className="space-y-4 rounded-lg border border-border bg-card p-4 sm:p-6">
                  {exp.caseStudy.map(({ heading, text }) => (
                    <div key={heading}>
                      <h4 className="mb-1 font-semibold">{heading}</h4>
                      <p className="leading-relaxed text-foreground/80">{text}</p>
                    </div>
                  ))}
                </div>
              </details>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
