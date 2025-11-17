const ContactSection = () => {
  const contacts = [
    {
      label: "LinkedIn",
      value: "linkedin.com/in/amine-el-hafsi",
      href: "https://linkedin.com/in/amine-el-hafsi",
    },
    {
      label: "TikTok",
      value: "tiktok.com/@trendup_maroc",
      href: "https://tiktok.com/@trendup_maroc",
    },
    {
      label: "Instagram",
      value: "instagram.com/hafssiamine",
      href: "https://instagram.com/hafssiamine",
    },
    {
      label: "Facebook",
      value: "facebook.com/amine.hafssi",
      href: "https://facebook.com/amine.hafssi",
    },
    {
      label: "Email",
      value: "amineelhafsi@email.com",
      href: "mailto:amineelhafsi@email.com",
    },
    {
      label: "Téléphone",
      value: "+212 6 07 37 14 63",
      href: "tel:+212607371463",
    },
  ]

  return (
    <section id="contact" className="space-y-8 my-13">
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
            className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:border-accent hover:bg-card/80 transition-all group cursor-pointer"
          >
            <span className="font-medium">{contact.label}</span>
            <span className="text-muted-foreground text-sm">{contact.value}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default ContactSection
