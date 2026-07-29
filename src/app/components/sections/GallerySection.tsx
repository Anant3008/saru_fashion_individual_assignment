import React from "react";
import { Instagram, Scissors } from "lucide-react";
import { images, INSTAGRAM_URL } from "../../content/constants";

export function GallerySection() {
  return (
    <section className="editorial" aria-label="Studio craft editorial">
      <div className="editorial__large">
        <img src={images.editorialA} alt="White dress" loading="lazy" decoding="async" />
      </div>
      <div className="editorial__note">
        <Scissors aria-hidden="true" />
        <p className="eyebrow">The close-up</p>
        <h2>Can't stop looking at it.</h2>
        <p>Every time a person looks at the work , they can't take their eyes off of it , it will make you feel like a celebrity. You shouldn't ask for attention in a piece like this - it belongs to you.</p>
        <a
          className="button button--light editorial__instagram"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
        >
          View more on Instagram
          <Instagram aria-hidden="true" />
        </a>
      </div>
      <div className="editorial__small">
        <img src={images.editorialB} alt="Pink baby dress" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
