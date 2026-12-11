import { ArrowUpRight } from "lucide-react";
import SiteLink from "./SiteLink.jsx";

/** Image-led specialty card, with the appointment path always visible. */
export default function ImageCard({ item }) {
  const topic = item.title.toLowerCase().includes("trauma") ? "Trauma & emergency follow-up" : item.title.toLowerCase().includes("diagnostic") ? "Diagnostic services" : item.title.toLowerCase().includes("orthopaedic") ? "Orthopaedic consultation" : item.title.toLowerCase().includes("theatre") ? "Operation theatres" : item.title.toLowerCase().includes("icu") ? "ICU and HDU" : item.title.toLowerCase().includes("physiotherapy") ? "Physiotherapy and rehabilitation" : "Other enquiry";
  const appointmentHref = `/contact-us/?specialty=${encodeURIComponent(topic)}#appointment`;
  return <article className="group relative mr-4 h-[clamp(430px,47vw,620px)] w-[clamp(325px,35vw,465px)] shrink-0 overflow-hidden rounded-[8px] bg-ink text-paper">
    <img src={item.image} alt={item.imageAlt || item.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"/>
    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/75"/>
    <div className="relative flex h-full flex-col justify-between p-6 md:p-7">
      <div className="flex items-start justify-between gap-4"><p className="text-[clamp(44px,3.7vw,58px)] font-medium leading-none tracking-[-0.03em]">{item.n}</p><div className="flex flex-col items-end gap-1 pt-1 text-right"><p className="t-list-title max-w-[17ch]">{item.title}</p>{item.sub && <p className="t-small font-normal text-paper/70">{item.sub}</p>}</div></div>
      <div className="flex flex-col items-start gap-5"><p className="max-w-[32ch] text-[clamp(17px,1.15vw,19px)] leading-[1.4] tracking-[0.01em] text-paper/90">{item.desc}</p><SiteLink href={appointmentHref} className="specialty-appointment-link">Request an appointment <ArrowUpRight size={16} aria-hidden="true"/></SiteLink></div>
    </div>
  </article>;
}
