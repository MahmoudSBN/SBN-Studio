"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { projects } from "@/lib/studio";
import { Arrow, SectionLabel } from "./ui";

const count = projects.length;
const slotOffsets = [-1.6, -.93, 0, .93, 1.6];
const slotScales = [.53, .74, 1, .74, .53];
const position = (index: number, active: number) => (index - active + count + 2) % count - 2;
const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

function UpcomingArt({ index }: { index: number }) {
  return <span className={`upcoming-art upcoming-${index}`} aria-hidden="true">
    <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx="120" cy="145" rx={24 + i * 6} ry={42 + i * 8} transform={`rotate(${index * 24 - 50} 120 145)`} fill="none" stroke="currentColor" strokeWidth="1" />)}
    </svg>
    <span className="upcoming-index">SBN / {indexLabel(index)}</span>
    <span className="upcoming-caption">Upcoming<br />project</span>
  </span>;
}

export function Projects() {
  const [selection, setSelection] = useState({ index: 0, previous: 0 });
  const [showDetails, setShowDetails] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const selected = projects[selection.index];

  function select(index: number) {
    setSelection((old) => {
      const next = (index + count) % count;
      return next === old.index ? old : { index: next, previous: old.index };
    });
  }
  function step(direction: number) {
    setSelection((old) => ({ index: (old.index + direction + count) % count, previous: old.index }));
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }
  useEffect(() => {
    if (showDetails && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [showDetails]);

  return <section id="work" className="gallery-section" aria-labelledby="work-title">
    <div className="gallery-heading shell">
      <div><SectionLabel number="01">Portfolio</SectionLabel><h2 id="work-title">Selected work</h2></div>
      <span className="gallery-heading-note">Project gallery <span aria-hidden="true">↘</span></span>
    </div>
    <div className="gallery-browser" role="region" aria-roledescription="carousel" aria-label="Portfolio gallery" onKeyDown={onKeyDown}>
      <div className="selected-project" aria-live="polite" aria-atomic="true">
        <h3>{selected.title}</h3>
        <p>{selected.cover ? `Client / ${selected.client}` : selected.client}</p>
      </div>
      <div className="gallery-stage"
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 45) {
            swiped.current = true;
            step(distance < 0 ? 1 : -1);
            window.setTimeout(() => { swiped.current = false; }, 400);
          }
          touchStart.current = null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}>
        {projects.map((project, index) => {
          const slot = position(index, selection.index);
          const previousSlot = position(index, selection.previous);
          const style = {
            "--slot": slotOffsets[slot + 2],
            "--scale": slotScales[slot + 2],
            "--duration": Math.abs(slot - previousSlot) > 2 ? "0ms" : "420ms",
          } as CSSProperties;
          return <button key={index} type="button" className="gallery-card" style={style} data-distance={Math.abs(slot)}
            aria-current={slot === 0 ? "true" : undefined}
            aria-label={slot === 0 && project.cover ? `Open ${project.title}` : `Select ${project.title}, position ${index + 1} of ${count}`}
            aria-disabled={slot === 0 && !project.cover ? true : undefined}
            onClick={(event) => {
              if (swiped.current) return;
              if (slot !== 0) select(index);
              else if (project.cover) { detailTrigger.current = event.currentTarget; setShowDetails(true); }
            }}>
            {project.cover
              ? <Image src={project.cover} alt={`${project.client} project cover`} fill sizes="(max-width: 760px) 68vw, 24vw" priority={index === 0} />
              : <UpcomingArt index={index} />}
          </button>;
        })}
      </div>
      <div className="gallery-controls">
        <button type="button" className="circle-control" onClick={() => step(-1)} aria-label="Previous project"><Arrow diagonal={false} /></button>
        <span className="gallery-count" aria-hidden="true">{indexLabel(selection.index)} <i /> {String(count).padStart(2, "0")}</span>
        <button type="button" className="circle-control" onClick={() => step(1)} aria-label="Next project"><Arrow diagonal={false} /></button>
      </div>
    </div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title"
      onClose={() => { setShowDetails(false); detailTrigger.current?.focus(); }}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      {showDetails && selected.cover && <>
        <button type="button" className="dialog-close" aria-label="Close project" onClick={() => dialog.current?.close()}>×</button>
        <div className="dialog-content">
          <div className="dialog-intro">
            <div className="dialog-cover"><Image src={selected.cover} alt={`${selected.client} cover`} fill sizes="(max-width: 600px) 80vw, 340px" /></div>
            <div className="dialog-copy"><div className="hero-eyebrow">{selected.client} / {selected.discipline}</div><h2 id="project-dialog-title">{selected.title}</h2><p>{selected.summary}</p></div>
          </div>
          <div className="dialog-images">{selected.images?.map((image, index) => <div key={image}><Image src={image} alt={`${selected.client} project image ${index + 1}`} fill sizes="(max-width: 1100px) 90vw, 1028px" /></div>)}</div>
        </div>
      </>}
    </dialog>
  </section>;
}
