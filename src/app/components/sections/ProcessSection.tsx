import React from "react";
import { process } from "../../content/constants";
import { SectionHeading } from "../shared/SectionHeading";

export function ProcessSection() {
  return (
    <section className="process section" id="process">
      <SectionHeading eyebrow="The process" title="Three calm steps to a piece that feels right." align="center" />
      <div className="process__grid">
        {process.map(([number, title, copy]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
