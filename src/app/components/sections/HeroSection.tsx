import React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { images } from "../../content/constants";
import { Button } from "../shared/Button";

export function HeroSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section
      className="hero"
      id="home"
      aria-label="Detailed hand embroidery created at Saru's Fashion Studio"
      style={{ backgroundImage: `url(${images.hero})` }}
    >
      <div className="hero__veil" />
      <div className="hero__content">
        <p className="eyebrow eyebrow--light">Custom blouse & occasion wear · Kondapur</p>
        <h1>Custom fitted. <br /><em>Unapologetically gorgeous.</em></h1>
        <p className="hero__copy">No compromises, no adjusting all night. Just hand-crafted stitching that honors your frame and lets your confidence do the loud talking.</p>
        <div className="hero__buttons">
          <Button onClick={() => onNavigate("visit")} variant="light">Book a fitting <ArrowRight /></Button>
          <Button onClick={() => onNavigate("work")} variant="outline">Explore our work</Button>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => onNavigate("studio")} aria-label="Scroll to studio story">
        <span>Discover the studio</span><ArrowDown aria-hidden="true" />
      </button>
    </section>
  );
}
