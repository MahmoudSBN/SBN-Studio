import Image from "next/image";
import { Arrow, SectionLabel } from "./ui";

export function StudioSection() {
  return <section id="studio" className="studio-section" aria-labelledby="studio-title">
    <div className="studio-letter-clip" aria-hidden="true">
      <Image className="studio-letters" src="/studio/sbn-letters.svg" alt="" width={1920} height={346} unoptimized />
    </div>
    <div className="studio-layout">
      <div className="studio-heading">
        <SectionLabel number="03">The Studio</SectionLabel>
        <h2 id="studio-title">A considered<br />point of view<span className="studio-period" aria-hidden="true" /></h2>
      </div>
      <Image className="studio-bulb" src="/studio/ice-cream-bulb.png" alt="" width={640} height={1252} unoptimized />
      <div className="studio-copy">
        <p>SBN Design is an independent creative design studio working across identity, graphics, and digital design. The practice brings a direct, expressive approach to each project, with close attention to the details that make a visual language recognizable.</p>
        <a className="studio-contact-link" href="#contact"><span aria-hidden="true"><Arrow /></span>Start a conversation</a>
      </div>
    </div>
  </section>;
}
