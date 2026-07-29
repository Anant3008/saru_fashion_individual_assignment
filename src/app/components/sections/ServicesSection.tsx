import React from "react";
import { services } from "../../content/constants";
import { SectionHeading } from "../shared/SectionHeading";
import { ProductCard } from "../shared/ProductCard";

export function ServicesSection() {
  return (
    <section className="work section" id="work">
      <SectionHeading
        eyebrow="What we make"
        title="From first sketch to dressed to impress."
        copy="Stitched for your body, cut for your frame—so you walk in saying 'Main apni favorite hoon' without any shame!"
      />
      <div className="product-grid">
        {services.map((service, index) => <ProductCard key={service.name} service={service} index={index} />)}
      </div>
    </section>
  );
}