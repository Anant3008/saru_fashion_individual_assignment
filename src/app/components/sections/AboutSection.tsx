import React from "react";
import { ArrowRight } from "lucide-react";
import { images, PHONE } from "../../content/constants";
import { SectionHeading } from "../shared/SectionHeading";
import { Button } from "../shared/Button";

export function AboutSection() {
  return (
    <section className="story section" id="studio">
      <div className="story__image">
        <img src={images.story} alt="Hand-embellished blouse created at Saru's Fashion Studio" loading="lazy" decoding="async" />
      </div>
      <div className="story__copy">
        <SectionHeading
          eyebrow="The studio"
          title="Serious about the fit. Playful with the attention."
          copy="Forget off-the-rack clothes that never sit right. At Saru’s, we design around your drape and how you want to feel—so you can enjoy the celebration without adjusting your outfit once."
        />
        <blockquote>
          “Be modest with your words, but never with your neckline.”
          <cite>— Saru, founder & designer</cite>
        </blockquote>
        <Button href={`https://wa.me/${PHONE}?text=${encodeURIComponent("Hello Saru, I'd like to discuss a custom blouse.")}`}>Meet us at the studio <ArrowRight /></Button>
      </div>
    </section>
  );
}
