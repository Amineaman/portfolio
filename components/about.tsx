"use client"

export default function About() {
  return (
    <section id="about" className="py-16 border-t border-border">
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-accent">About</h2>
          <p className="text-foreground/80 leading-relaxed mb-6">
            Passionate about digital marketing and training, I've developed comprehensive expertise spanning
            communication, community management, and content creation. My journey is built on real-world experience in
            training, digital education, and community initiatives.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            My approach rests on three pillars: <span className="font-semibold text-accent">the human element</span>{" "}
            (listening, motivation, leadership), <span className="font-semibold text-accent">communication</span>{" "}
            (creating connections and impact), and <span className="font-semibold text-accent">creativity</span>{" "}
            (transforming ideas into measurable results).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-6">
          {[
            { label: "Languages", value: "Arabic, French, English" },
            { label: "Location", value: "Casablanca, Morocco" },
            { label: "Availability", value: "Open to opportunities" },
          ].map((item) => (
            <div key={item.label} className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-foreground/60 mb-2">{item.label}</p>
              <p className="font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <p className="text-sm text-foreground/60 mb-2">Personal Values</p>
          <div className="flex flex-wrap gap-2">
            {["Vision", "Discipline", "Collaboration", "Impact"].map((value) => (
              <span key={value} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
