"use client"

export default function Skills() {
  const skillCategories = [
    {
      title: "Marketing & Communication",
      skills: [
        "Campaign Planning & Management",
        "Community Management (Meta, TikTok, LinkedIn)",
        "Digital Content Strategy",
        "SEO & Web Content Management",
      ],
    },
    {
      title: "Design & Creative",
      skills: [
        "Canva Pro - Publications & Graphics",
        "Video Editing (CapCut, Premiere Rush)",
        "Creative Writing & Storytelling",
        "Photoshop & Illustrator Basics",
      ],
    },
    {
      title: "Technical & Tools",
      skills: [
        "WordPress + Elementor",
        "HTML / CSS Fundamentals",
        "Google Analytics & Performance Tracking",
        "Notion, Tally, Google Workspace",
      ],
    },
    {
      title: "Leadership & Soft Skills",
      skills: [
        "Team Leadership & Motivation",
        "Strategic Planning & Organization",
        "Positive Communication",
        "Quick Learning & Initiative",
      ],
    },
  ]

  return (
    <section id="skills" className="py-16 border-t border-border">
      <h2 className="text-3xl font-bold mb-12 text-accent">Skills & Expertise</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-card p-6 rounded-lg border border-border hover:border-accent transition-colors"
          >
            <h3 className="text-lg font-semibold mb-4 text-accent">{category.title}</h3>
            <ul className="space-y-3">
              {category.skills.map((skill, idx) => (
                <li key={idx} className="text-foreground/70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-card p-6 rounded-lg border border-border">
        <h3 className="text-lg font-semibold mb-4 text-accent">Education</h3>
        <div className="space-y-4">
          <div>
            <p className="font-semibold">Digital Marketing Certification</p>
            <p className="text-sm text-foreground/60">Jadara Foundation</p>
            <p className="text-sm text-foreground/50">Strategy, SEO, Ads, CRM, Data Analytics, KPI Tracking</p>
          </div>
          <div>
            <p className="font-semibold">Professional Digital Marketing Training</p>
            <p className="text-sm text-foreground/60">Professional Marketing Center</p>
            <p className="text-sm text-foreground/50">Digital Communication, Content Creation, Branding</p>
          </div>
          <div>
            <p className="font-semibold">Continuous Learning</p>
            <p className="text-sm text-foreground/60">Self-directed Learning</p>
            <p className="text-sm text-foreground/50">WordPress, Elementor, AI Tools, Canva, GSAP, Notion</p>
          </div>
        </div>
      </div>
    </section>
  )
}
