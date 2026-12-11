import Reveal from "./ui/Reveal.jsx";
import { useEffect, useMemo, useState } from "react";
import ArrowSwapIcon from "./ui/ArrowSwapIcon.jsx";
import { CONTACT } from "../data/content.js";
import "./doctors.css";

const BOOK_HREF = "#home-contact-appointment";
const DOCTORS = [
  {
    id: "omar-pervez",
    number: "01",
    name: "Dr Omar Pervez",
    role: "Orthopaedic Surgeon",
    specialty: "Orthopaedic surgery",
    note: "Expert diagnosis · Lasting relief",
    image: "/media/omar-pervez.jpg",
    featured: true,
    phone: CONTACT.mobile,
    phoneHref: CONTACT.mobileHref,
  },
  { id: "orthopaedic", number: "02", name: "Dr", role: "Consultant Orthopaedic Surgeon", specialty: "Orthopaedic surgery" },
  { id: "trauma", number: "03", name: "Dr", role: "Trauma and Emergency Physician", specialty: "Trauma and emergency" },
  { id: "spine", number: "04", name: "Dr", role: "Spine Specialist", specialty: "Spine" },
  { id: "knee", number: "05", name: "Dr", role: "Knee and Sports Surgeon", specialty: "Knee and sports" },
  { id: "hand", number: "06", name: "Dr", role: "Hand and Wrist Surgeon", specialty: "Hand and wrist" },
  { id: "physiotherapy", number: "07", name: "Dr", role: "Physiotherapist", specialty: "Physiotherapy" },
  { id: "radiology", number: "08", name: "Dr", role: "Consultant Radiologist", specialty: "Radiology" },
  { id: "general", number: "09", name: "Dr", role: "General Physician", specialty: "General medicine" },
];

const SUGGESTIONS = [
  { terms: ["accident", "injury", "injured", "fracture", "broken", "emergency", "trauma", "fall"], specialty: "Trauma and emergency" },
  { terms: ["spine", "back", "neck", "disc", "sciatica"], specialty: "Spine" },
  { terms: ["knee", "sport", "sports", "acl", "ligament", "joint"], specialty: "Knee and sports" },
  { terms: ["hand", "wrist", "finger", "thumb"], specialty: "Hand and wrist" },
  { terms: ["physio", "physiotherapy", "rehab", "rehabilitation", "mobility", "recovery"], specialty: "Physiotherapy" },
  { terms: ["scan", "x-ray", "xray", "ct", "ultrasound", "radiology", "imaging"], specialty: "Radiology" },
  { terms: ["fever", "cough", "diabetes", "general physician", "headache"], specialty: "General medicine" },
  { terms: ["bone", "orthopaedic", "orthopedic", "shoulder", "ankle", "elbow"], specialty: "Orthopaedic surgery" },
];

function matchSpecialty(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return "All";
  return SUGGESTIONS.find(({ terms }) => terms.some((term) => normalized.includes(term)))?.specialty || "All";
}

function DoctorCard({ doctor }) {
  return (
    <article className={`doctor-card${doctor.featured ? " doctor-card--featured" : ""}`}>
      <div className="doctor-card-topline">
        <span className="doctor-card-number">{doctor.number}</span>
        <span className="doctor-card-specialty">{doctor.specialty}</span>
      </div>
      <div className="doctor-card-main">
        {doctor.image && <img className="doctor-card-photo" src={doctor.image} alt="Dr Omar Pervez at Bone Care Trauma Centre" loading="lazy" />}
        <div className="doctor-card-copy">
          <Reveal as="h3">{doctor.name}</Reveal>
          <p className="doctor-role">{doctor.role}</p>
          {doctor.note && <p className="doctor-note">{doctor.note}</p>}
        </div>
      </div>
      <div className="doctor-card-footer">
        {doctor.featured ? <a className="doctor-phone" href={doctor.phoneHref}>{doctor.phone}</a> : <span className="doctor-timings">Timings on request</span>}
        <a className="doctor-book arrow-swap-trigger" href={BOOK_HREF}>Book appointment <ArrowSwapIcon size={34} /></a>
      </div>
    </article>
  );
}

function DoctorColumn({ doctors, className, label }) {
  if (!doctors.length) return <div className={`doctor-column ${className}`} aria-hidden="true" />;
  return (
    <div className={`doctor-column ${className}`} aria-label={label}>
      {[0, 1].map((group) => (
        <div className="doctor-track-group" key={group} aria-hidden={group === 1}>
          {doctors.map((doctor) => <DoctorCard key={`${group}-${doctor.id}`} doctor={doctor} />)}
        </div>
      ))}
    </div>
  );
}

export default function Doctors() {
  const [activeSpecialty, setActiveSpecialty] = useState("All");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    const receiveHeroSearch = (event) => {
      const query = String(event.detail || "").trim();
      setProblem(query);
      setActiveSpecialty(matchSpecialty(query));
    };
    window.addEventListener("bctc:doctor-search", receiveHeroSearch);
    return () => window.removeEventListener("bctc:doctor-search", receiveHeroSearch);
  }, []);

  const visibleDoctors = useMemo(
    () => activeSpecialty === "All" ? DOCTORS : DOCTORS.filter((doctor) => doctor.specialty === activeSpecialty),
    [activeSpecialty],
  );
  const leftDoctors = visibleDoctors.filter((_, index) => index % 2 === 0);
  const rightDoctors = visibleDoctors.filter((_, index) => index % 2 === 1).reverse();

  const suggestSpecialist = (event) => {
    event.preventDefault();
    setActiveSpecialty(matchSpecialty(problem));
  };

  return (
    <section className="doctors-section" id="doctors" aria-labelledby="doctors-heading">
      <svg className="doctors-contour" viewBox="0 0 800 720" fill="none" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M-120 ${-150 + i * 22} C 80 ${-40 + i * 20}, 230 ${-20 + i * 18}, 390 ${170 + i * 12} S 610 ${430 + i * 8}, 890 ${550 + i * 4}`} />
        ))}
      </svg>
      <div className="doctors-layout">
        <div className="doctors-intro">
          <Reveal as="h2" id="doctors-heading">Find a <em>doctor.</em></Reveal>
          <p className="doctors-description">Search by specialty, or describe your problem and we'll point you to the right specialist.</p>
          <form className="doctor-suggest-form" onSubmit={suggestSpecialist}>
            <label htmlFor="doctor-problem">Describe your problem</label>
            <div className="doctor-search-control">
              <input id="doctor-problem" type="search" value={problem} onChange={(event) => setProblem(event.target.value)} placeholder="e.g. knee pain or a recent injury" maxLength={180} />
              <button className="doctor-suggest-button arrow-swap-trigger" type="submit"><span>Suggest a specialist</span><ArrowSwapIcon size={38} /></button>
            </div>
          </form>
          <a className="doctors-call" href={CONTACT.mobileHref}>Need help choosing? Call {CONTACT.mobile}</a>
        </div>

        <div className="doctors-directory" aria-label="Doctor profiles">
          <div className="doctors-marquee">
            <DoctorColumn doctors={leftDoctors} className="doctor-column--slow" label="Doctor profiles, first scrolling column" />
            <DoctorColumn doctors={rightDoctors} className="doctor-column--fast" label="Doctor profiles, second scrolling column" />
          </div>
        </div>
      </div>
    </section>
  );
}
