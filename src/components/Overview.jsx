import { useState } from "react";
import SiteLink from "./ui/SiteLink.jsx";
import ArrowSwapIcon from "./ui/ArrowSwapIcon.jsx";
import Reveal from "./ui/Reveal.jsx";
import { CONTACT } from "../data/content.js";
import "./overview.css";

const AREAS = [
  { id: "shoulder", label: "Shoulder", short: "01", points: [{ left: "33.1%", top: "15.8%" }], title: "Shoulder & arm", detail: "Ask our team about orthopaedic assessment for shoulder or arm pain and injury.", options: ["Orthopaedic consultation", "Diagnostics", "Trauma support"] },
  { id: "arm", label: "Arm", short: "02", points: [{ left: "73.4%", top: "30.5%" }], title: "Arm & wrist", detail: "Our team can guide you on the next step for arm, wrist or other orthopaedic concerns.", options: ["Orthopaedic consultation", "X-ray / CT enquiry", "Emergency support"] },
  { id: "spine", label: "Back & spine", short: "03", points: [{ left: "55.5%", top: "10.9%" }], title: "Neck & spine", detail: "Speak with the hospital about an assessment for neck, back or spine concerns.", options: ["Orthopaedic consultation", "Diagnostics", "General OPD"] },
  { id: "hip", label: "Hip", short: "04", points: [{ left: "62.4%", top: "43.1%" }], title: "Hip", detail: "Contact the hospital team to ask about orthopaedic assessment for hip pain or injury.", options: ["Orthopaedic consultation", "Diagnostics", "Trauma support"] },
  { id: "leg", label: "Leg", short: "05", points: [{ left: "61.2%", top: "57.2%" }], title: "Upper leg", detail: "Ask our team about an assessment for thigh or upper-leg pain and injury.", options: ["Orthopaedic consultation", "Diagnostics", "Physiotherapy"] },
  { id: "knee", label: "Knee", short: "06", points: [{ left: "41.8%", top: "69.5%" }], title: "Knee", detail: "Request information about knee care, including the hospital’s knee replacement service.", options: ["Knee replacement enquiry", "Orthopaedic consultation", "Physiotherapy"] },
  { id: "ankle", label: "Ankle & foot", short: "07", points: [{ left: "63.9%", top: "90.9%" }], title: "Ankle & foot", detail: "Contact our team about a suitable assessment for ankle or foot concerns.", options: ["Orthopaedic consultation", "Trauma support", "Diagnostics"] },
];

function AnatomyIllustration({ activeId, onSelect }) {
  return <div className="anatomy-stage" role="group" aria-label="Interactive musculoskeletal care map. Choose a marker or body region to explore care options.">
    <div className="anatomy-image-wrap" role="group" aria-label="Select one of the marked body-region points">
      <img className="anatomy-figure" src="/media/anatomy-muscular-reference.png" alt="Illustrated front view of the human muscular system, with selectable body regions"/>
      <div className="anatomy-hotspots" aria-label="Choose a marked body point">{AREAS.flatMap(area => area.points.map((point, index) => <button key={`${area.id}-${index}`} type="button" className={`anatomy-hotspot ${activeId === area.id ? "is-active" : ""}`} style={point} onClick={() => onSelect(area.id)} aria-pressed={activeId === area.id} aria-label={`Select ${area.label}`} title={area.label}><span/><b>{area.short}</b></button>))}</div>
    </div>
  </div>;
}

export default function Overview() {
  const [activeId, setActiveId] = useState("knee");
  const active = AREAS.find(area => area.id === activeId) || AREAS[0];
  const appointmentUrl = `/contact-us/?region=${active.id}#appointment`;
  return <section className="care-map-section" id="overview" aria-labelledby="care-map-heading">
    <div className="px-site care-map-wrap">
      <div className="care-map-intro">
        <div className="care-map-heading-row">
          <Reveal className="care-map-copy">
            <h2 id="care-map-heading">Start with<br/><em>where it hurts.</em></h2>
            <p>From orthopaedics to trauma care, find a clear next step with Bone Care. Choose a region to explore the right enquiry pathway.</p>
            <div className="care-map-selected" aria-live="polite" aria-atomic="true"><div><h3>{active.title}</h3><p>{active.detail}</p></div><SiteLink href={appointmentUrl} className="arrow-swap-trigger" aria-label={`Request an appointment for ${active.title}`}><ArrowSwapIcon size={40}/></SiteLink></div>
          </Reveal>
          <Reveal className="care-map-explorer" delay={0.12}>
            <AnatomyIllustration activeId={activeId} onSelect={setActiveId}/>
            {/* <div className="care-map-actions"><SiteLink href={appointmentUrl} className="care-map-primary arrow-swap-trigger">Request an appointment <ArrowSwapIcon/></SiteLink><a href={CONTACT.mobileHref} className="care-map-secondary arrow-swap-trigger">Emergency? Call our team <ArrowSwapIcon/></a></div> */}
          </Reveal>
        </div>
      </div>
    </div>
  </section>;
}
