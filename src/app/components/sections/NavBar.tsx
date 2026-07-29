import React, { useEffect, useState } from "react";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import { PHONE } from "../../content/constants";
import { Button } from "../shared/Button";
import saruLogo from "@/imports/saru_fashion.jpg";

export function NavBar({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [
    ["Studio", "studio"],
    ["Work", "work"],
    ["Process", "process"],
    ["Visit", "visit"],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <button className="brand" onClick={() => go("home")} aria-label="Saru's Fashion Studio, return home">
          <img src={saruLogo} alt="" />
          <span>Saru's</span>
          <small>Fashion Studio</small>
        </button>

        <nav className="nav__links" aria-label="Primary navigation">
          {links.map(([label, id]) => (
            <button key={id} onClick={() => go(id)}>{label}</button>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={`tel:+${PHONE}`} aria-label="Call Saru's Fashion Studio">
            <Phone aria-hidden="true" />
            <span>+91 99890 17733</span>
          </a>
          <Button onClick={() => go("visit")} variant={scrolled ? "solid" : "light"}>Book a fitting</Button>
        </div>

        <button className="icon-button nav__menu" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <Menu aria-hidden="true" />
        </button>
      </header>

      <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <span className="wordmark">Saru's</span>
          <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu">
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(([label, id], index) => (
            <button key={id} onClick={() => go(id)} tabIndex={open ? 0 : -1}>
              <span>0{index + 1}</span>{label}
            </button>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <p>Kondapur, Hyderabad</p>
          <Button href={`https://wa.me/${PHONE}`} className="mobile-menu__cta">Start on WhatsApp <ArrowRight /></Button>
        </div>
      </div>
    </>
  );
}
