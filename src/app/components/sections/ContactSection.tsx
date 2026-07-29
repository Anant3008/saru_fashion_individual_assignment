import React, { FormEvent, useState } from "react";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { ADDRESS, MAPS_URL, INSTAGRAM_URL, PHONE } from "../../content/constants";
import { SectionHeading } from "../shared/SectionHeading";
import { Button } from "../shared/Button";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Saru, I'd like to book a fitting.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `I'm looking for: ${data.get("service")}`,
      data.get("note") ? `Note: ${data.get("note")}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section className="visit section" id="visit">
      <div className="visit__intro">
        <SectionHeading
          eyebrow="Visit the studio"
          title="Bring the saree. We'll begin there."
          copy="Appointments help us give every fitting unhurried attention. Share a few details and continue the conversation on WhatsApp."
        />
        <div className="visit__details">
          <a href={MAPS_URL} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span>{ADDRESS}</span></a>
          <a href={`tel:+${PHONE}`}><Phone aria-hidden="true" /><span>+91 99890 17733</span></a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram aria-hidden="true" /><span>@sarusfashionstudio</span></a>
        </div>
      </div>

      <form className="booking-form" onSubmit={submit}>
        <div className="field-row">
          <label>
            <span>Your name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Phone number</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9 +()-]{10,}" required />
          </label>
        </div>
        <label>
          <span>What can we make for you?</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Custom blouse</option>
            <option>Bridal blouse</option>
            <option>Maggam or aari work</option>
            <option>Lehenga stitching</option>
            <option>Alterations and finishing</option>
          </select>
        </label>
        <label>
          <span>A little context <small>(optional)</small></span>
          <textarea name="note" rows={3} placeholder="Occasion, date, fabric, or detail you have in mind" />
        </label>
        <Button className="booking-form__submit">Continue on WhatsApp <MessageCircle /></Button>
        <p className="form-note" aria-live="polite">{sent ? "WhatsApp opened with your details ready to send." : "No payment or commitment—just a first conversation."}</p>
      </form>
    </section>
  );
}