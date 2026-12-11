import Reveal from "./ui/Reveal.jsx";
import SplitText from "./ui/SplitText.jsx";
import { CTA as CTA_DATA, CONTACT, MEDIA } from "../data/content.js";
import { CONTACT_PAGE } from "../data/contact.js";
import AppointmentForm from "./AppointmentForm.jsx";
import "./cta.css";

/**
 * SECTION 8 — Final Call to Action
 * Facilities (sticky) ke upar overlay hota hai. z-20 + opaque bg zaroori hai. */
export default function CTA() {
  return (
    <section
      id="contact"
      data-theme="dark"
      data-logo="colored"
      className="relative z-30 min-h-[100svh] w-full overflow-hidden bg-ink shadow-[0_-30px_60px_rgba(0,0,0,0.35)]"    >
      <img
        src={MEDIA.ctaImage}
        alt="Bone Care Trauma Centre — patient care"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

      <div className="home-contact-shell relative z-10 flex min-h-[100svh] w-full items-center py-[clamp(72px,9vw,140px)]">
        <div className="home-contact-grid">
        <div className="home-contact-copy flex max-w-[64ch] flex-col items-start gap-6">
          <SplitText as="h2" lines={CTA_DATA.title} className="t-h2 max-w-[18ch] text-paper" />
          <Reveal delay={0.2}>
            <p className="max-w-[46ch] text-[clamp(17px,1.35vw,20px)] leading-[1.5] text-paper/90">{CTA_DATA.text}</p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="home-contact-details" aria-label="Hospital contact details">
              <div className="home-contact-row">
                <strong>Emergency &amp; reception</strong>
                <span className="home-contact-value"><a href={CONTACT.phone1Href}>{CONTACT.phone1}</a><i aria-hidden="true">/</i><a href={CONTACT.phone2Href}>{CONTACT.phone2}</a></span>
              </div>
              <a className="home-contact-row" href={`https://wa.me/${CONTACT.mobile.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                <strong>WhatsApp</strong><span className="home-contact-value">{CONTACT.mobile}</span>
              </a>
              <a className="home-contact-row" href={CONTACT.emailHref}>
                <strong>Email</strong><span className="home-contact-value">{CONTACT.email}</span>
              </a>
              <a className="home-contact-row" href={CONTACT_PAGE.mapsUrl} target="_blank" rel="noopener noreferrer">
                <strong>Visit</strong><span className="home-contact-value">Hyderabad, Sindh, Pakistan</span>
              </a>
            </div>
          </Reveal>
        </div>
        <div id="home-contact-appointment" className="home-contact-form"><AppointmentForm variant="embedded" /></div>
        </div>
      </div>
    </section>
  );
}
