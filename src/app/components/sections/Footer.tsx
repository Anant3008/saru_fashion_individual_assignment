import React from "react";
import { INSTAGRAM_URL, MAPS_URL, PHONE } from "../../content/constants";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <span className="wordmark">Saru's</span>
        <p>Custom blouse & occasion wear<br />Kondapur, Hyderabad</p>
      </div>
      <div className="footer__links">
        <div><p>Studio</p><a href="#studio">Our story</a><a href="#process">How it works</a><a href="#visit">Book a fitting</a></div>
        <div><p>Connect</p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">WhatsApp</a><a href={MAPS_URL} target="_blank" rel="noreferrer">Directions</a></div>
      </div>
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Saru's Fashion Studio</p>
        <p>Made with care in Hyderabad</p>
      </div>
    </footer>
  );
}
