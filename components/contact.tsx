const ContactSection = () => {
  const contacts = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/amine-el-hafsi",
    },
    {
      label: "TikTok",
      href: "https://tiktok.com/@trendup_maroc",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/hafssiamine",
    },
    {
      label: "Facebook",
      href: "https://facebook.com/amine.hafssi",
    },
    {
      label: "Email",
      href: "mailto:amineelhafsi@email.com",
    },
    {
      label: "Téléphone",
      href: "tel:+212607371463",
    },
  ]

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Get in Touch</h2>
        <p className="text-muted-foreground">Let's connect and collaborate</p>
      </div>

      <div className="grid gap-4">
        {contacts.map((contact) => (
          <a
            key={contact.label}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent hover:bg-card/80 transition-all group cursor-pointer"
          >
            {contact.label}
          </a>
        ))}
      </div>
    </section>
  )
}

export default ContactSection
