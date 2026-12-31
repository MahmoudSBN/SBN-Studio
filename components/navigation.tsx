"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Arrow } from "./ui";

const links = [{ href: "#work", text: "Work" }, { href: "#services", text: "Services" }, { href: "#studio", text: "Studio" }, { href: "#contact", text: "Contact" }];

function Wordmark() {
  return <Image className="sbn-logo" src="/sbn-logo.webp.png" alt="SBN Design" width={3292} height={833} unoptimized />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header id="top" className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="shell header-inner flex items-center justify-between">
      <a className="brand" href="#top" aria-label="SBN Design home" onClick={() => setOpen(false)}><Wordmark /></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span className={open ? "menu-lines is-open" : "menu-lines"} aria-hidden="true"><i /><i /></span></button>
      <nav id="main-nav" className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={link.href === "#contact" ? "nav-contact" : ""}>{link.text}{link.href === "#contact" && <Arrow />}</a>)}
      </nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-inner flex items-center justify-between">
      <a href="#top" aria-label="SBN Design home"><Wordmark /></a>
      <span className="footer-copy">© {new Date().getFullYear()} SBN Design</span>
      <a className="back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </footer>;
}
