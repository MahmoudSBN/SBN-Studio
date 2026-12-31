import { Header, Footer } from "@/components/navigation";
import { Arrow, SectionLabel } from "@/components/ui";
import { Projects } from "@/components/projects";
import { ContactForm } from "@/components/contact-form";
import { StudioSection } from "@/components/studio-section";
import { services } from "@/lib/studio";

export default function Home() {
  return <>
    <Header />
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="accent-square" /> Independent creative design studio</div>
          <h1 id="hero-title">Design with <span className="script-word">character.</span></h1>
        </div>
        <div className="hero-intro">
          <span className="intro-rule" aria-hidden="true" />
          <p>SBN Design is an independent creative design studio shaping identities, graphics, and digital experiences with a distinct point of view.</p>
          <a className="primary-cta" href="#work">Explore the work <Arrow /></a>
        </div>
      </section>

      <Projects />

      <section id="services" className="section shell services-section" aria-labelledby="services-title">
        <div className="section-aside">
          <SectionLabel number="02">Capabilities</SectionLabel>
          <h2 id="services-title">Services<span className="accent-period">.</span></h2>
        </div>
        <div className="service-list">
          {services.map((service, index) => <details className="service-row" key={service.name}>
            <summary><span className="service-number">0{index + 1}</span><span className="service-name">{service.name}</span><span className="expand-icon" aria-hidden="true" /></summary>
            <p className="service-description">{service.description}</p>
            <p className="service-items">{service.items}</p>
          </details>)}
        </div>
      </section>

      <StudioSection />

      <section id="contact" className="section shell contact-section" aria-labelledby="contact-title">
        <div className="contact-intro">
          <SectionLabel number="04">Contact</SectionLabel>
          <h2 id="contact-title">Have a project<span className="accent-period">?</span></h2>
          <p>Share a few details about what you’re working on.</p>
        </div>
        <ContactForm />
      </section>
    </main>
    <Footer />
  </>;
}
