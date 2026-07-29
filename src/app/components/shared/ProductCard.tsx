import React from "react";
import { services } from "../../content/constants";

export function ProductCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={service.image} alt={service.alt} loading="lazy" decoding="async" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
      </div>
      <div className="product-card__meta">
        <span>0{index + 1}</span>
        <h3>{service.name}</h3>
        <p>{service.note}</p>
      </div>
    </article>
  );
}
