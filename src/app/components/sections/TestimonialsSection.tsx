import React from "react";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section className="testimonial section" aria-label="Client note">
      <Quote aria-hidden="true" />
      <blockquote>
        “I bought two lehengas (one for my reception)... they were custom, exquisitely made, and fit really well. I really recommend Saru's Fashion Studio, they have great customer service.”
      </blockquote>
    </section>
  );
}
