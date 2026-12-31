export function Arrow({ diagonal = true }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="arrow-icon">
    {diagonal ? <path d="M6 18 18 6M7 6h11v11" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
  </svg>;
}

export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span className="label-line" />{children}</div>;
}
