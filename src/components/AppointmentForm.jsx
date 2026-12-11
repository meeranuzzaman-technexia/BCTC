import Reveal from "./ui/Reveal.jsx";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon.jsx";
import ArrowSwapIcon from "./ui/ArrowSwapIcon.jsx";
import { CONTACT } from "../data/content.js";
import "../pages/appointment.css";

const SPECIALTIES = ["Orthopaedic consultation", "Knee care / knee replacement", "Trauma & emergency follow-up", "Physiotherapy & rehabilitation", "Diagnostic services", "Other enquiry"];

function initialSpecialty(search = "") {
  const params = new URLSearchParams(search || (typeof window !== "undefined" ? window.location.search : ""));
  const region = params.get("region");
  const specialty = params.get("specialty");
  if (SPECIALTIES.includes(specialty)) return specialty;
  const aliases = {
    "Trauma & Emergency": SPECIALTIES[2],
    "Orthopaedic Surgery": SPECIALTIES[1],
    "Diagnostic Services": SPECIALTIES[4],
    "Surgical Care": SPECIALTIES[5],
    "Surgical Facilities": SPECIALTIES[5],
    "Physiotherapy & Rehabilitation": SPECIALTIES[3],
    "Patient Care & Support": SPECIALTIES[5],
  };
  if (aliases[specialty]) return aliases[specialty];
  const preset = { shoulder: SPECIALTIES[0], arm: SPECIALTIES[0], spine: SPECIALTIES[0], hip: SPECIALTIES[0], leg: SPECIALTIES[0], knee: SPECIALTIES[1], ankle: SPECIALTIES[0] };
  return preset[region] || SPECIALTIES[0];
}

export default function AppointmentForm({ variant = "section" }) {
  const location = useLocation();
  const [fields, setFields] = useState({ name: "", phone: "", specialty: initialSpecialty(location.search), date: "", time: "Any time" });
  const [message, setMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const specialty = initialSpecialty(location.search);
    setFields(current => current.specialty === specialty ? current : { ...current, specialty });
  }, [location.search]);

  const update = (event) => setFields(current => ({ ...current, [event.target.name]: event.target.value }));
  const requestAppointment = (event) => {
    event.preventDefault();
    const text = [
      "Hello Bone Care Trauma Centre, I would like to request an appointment.",
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      `Care area: ${fields.specialty}`,
      `Preferred date: ${fields.date || "Please suggest an available date"}`,
      `Preferred time: ${fields.time}`,
      "Please confirm availability and the appointment with me.",
    ].join("\n");
    const url = `https://wa.me/${CONTACT.mobileHref.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl("");
    const popup = window.open(url, "_blank");
    if (popup) {
      popup.opener = null;
      setMessage("WhatsApp opened with your request. Your appointment is not booked until the hospital confirms it.");
    } else {
      setWhatsappUrl(url);
      setMessage("Your browser blocked the WhatsApp window. Use the link below to continue.");
    }
  };

  const form = (
    <form className={`appointment-form ${variant === "hero" || variant === "home-hero" ? "appointment-form--hero" : ""} ${variant === "home-hero" ? "appointment-form--home-hero" : ""} ${variant === "hero" || variant === "embedded" ? "appointment-form--contact" : ""}`} onSubmit={requestAppointment} aria-label="Appointment request form">
      <div className="appointment-form-heading"><span>REQUEST AN APPOINTMENT</span></div>
      <div className="appointment-form-fields">
        <label>Full name<input name="name" value={fields.name} onChange={update} autoComplete="name" required maxLength={100} placeholder="Your name"/></label>
        <label>Phone number<input name="phone" value={fields.phone} onChange={update} autoComplete="tel" type="tel" required maxLength={40} placeholder="e.g. +92 3xx xxxxxxx"/></label>
        <label>Care area<select name="specialty" value={fields.specialty} onChange={update}>{SPECIALTIES.map(option => <option key={option}>{option}</option>)}</select></label>
        <div className="appointment-form-row">
          <label>Preferred date <span>(optional)</span><input name="date" type="date" min={new Date().toISOString().slice(0, 10)} value={fields.date} onChange={update}/></label>
          <label>Preferred time<select name="time" value={fields.time} onChange={update}><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
        </div>
      </div>
      <button className="appointment-submit arrow-swap-trigger" type="submit">Continue in WhatsApp <ArrowSwapIcon/></button>
      {message && <p className="appointment-status" role="status">{message}{whatsappUrl && <> <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={15}/> Open WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a></>}</p>}
    </form>
  );

  if (variant === "hero") {
    return <div className="appointment-hero-form" id="appointment">{form}</div>;
  }
  if (variant === "home-hero") {
    return <div className="appointment-hero-form appointment-hero-form--home" id="home-appointment">{form}</div>;
  }
  if (variant === "embedded") {
    return <div className="contact-appointment-form">{form}</div>;
  }

  return (
    <section className="appointment-section about-section px-site" id="appointment" aria-labelledby="appointment-heading">
      <div className="appointment-grid">
        <div className="appointment-intro">
          <p className="about-kicker about-muted"><CalendarDays size={16} aria-hidden="true"/> Patient appointments</p>
          <Reveal as="h2" id="appointment-heading">A clear next step<br/><span>starts here.</span></Reveal>
          <p>Share your preferred care area and a convenient time. Our team will follow up to confirm availability.</p>
          <a href={CONTACT.mobileHref} className="appointment-call arrow-swap-trigger">Need urgent help? Call {CONTACT.mobile}<ArrowSwapIcon/></a>
        </div>
        {form}
      </div>
    </section>
  );
}
