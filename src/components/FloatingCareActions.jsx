import { PhoneCall } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon.jsx";
import { CONTACT } from "../data/content.js";
import "./floating-care-actions.css";

const whatsappHref = `https://wa.me/${CONTACT.mobileHref.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Bone Care Trauma Centre, I need assistance.")}`;

export default function FloatingCareActions() {
  return (
    <nav className="floating-care-actions" aria-label="Quick contact options">
      <a className="floating-care-call" href={CONTACT.phone1Href} aria-label={`Call Bone Care on ${CONTACT.phone1}`}><PhoneCall size={18} aria-hidden="true"/><span>Emergency call</span></a>
      <a className="floating-care-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message Bone Care on WhatsApp"><WhatsAppIcon size={19}/><span>WhatsApp</span></a>
    </nav>
  );
}
