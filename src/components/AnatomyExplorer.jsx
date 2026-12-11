import { useState } from "react";
import { ArrowUpRight, Bone, Activity } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SiteLink from "./ui/SiteLink.jsx";

const PARTS = [
  { id: "shoulder", label: "Shoulder", x: 190, y: 96, issue: "Shoulder pain, stiffness or injury", care: "Orthopaedic assessment · Imaging · Treatment planning" },
  { id: "spine", label: "Spine", x: 190, y: 172, issue: "Back or neck pain, disc and posture concerns", care: "Spine consultation · Diagnostics · Rehabilitation" },
  { id: "hip", label: "Hip", x: 190, y: 249, issue: "Hip pain, mobility limitation or fracture", care: "Orthopaedic consultation · Trauma care · Recovery support" },
  { id: "knee", label: "Knee", x: 190, y: 337, issue: "Knee pain, sports injury or difficulty walking", care: "Knee assessment · Imaging · Surgical opinion" },
  { id: "ankle", label: "Ankle & foot", x: 190, y: 434, issue: "Ankle sprain, foot pain or lower-limb injury", care: "Injury evaluation · X-ray · Follow-up care" },
];
export default function AnatomyExplorer() {
  const [active, setActive] = useState(PARTS[1]);
  return <section id="body-map" className="relative overflow-hidden bg-[#0b2826] px-site py-[clamp(76px,10vw,150px)] text-paper">
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_.55fr] lg:items-end">
        <div><p className="t-small mb-5 uppercase tracking-[.2em] text-[#01CAB8]">ORTHOPAEDIC CARE · START WITH WHAT HURTS</p><h2 className="t-h2 max-w-[12ch]">Care for the way you move.</h2></div>
        <p className="t-base-lg max-w-[44ch] text-paper/70">Choose an area to explore common concerns and the care pathways available at Bone Care Trauma Centre.</p>
      </div>
      <div className="grid overflow-hidden rounded-[24px] border border-white/10 bg-[#123735] lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative flex min-h-[510px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,rgba(1,202,184,.13),transparent_55%)] p-6 md:min-h-[620px]">
          <div className="absolute left-7 top-7 text-[11px] uppercase tracking-[.2em] text-white/45">SELECT A TREATMENT AREA</div>
          <svg viewBox="0 0 380 500" className="h-[450px] max-w-full md:h-[540px]" role="img" aria-label="Interactive musculoskeletal body map">
            <defs><linearGradient id="bodyGlow" x1="0" x2="1"><stop stopColor="#9ce9df" stopOpacity=".25"/><stop offset=".5" stopColor="#e8fbf8" stopOpacity=".84"/><stop offset="1" stopColor="#9ce9df" stopOpacity=".25"/></linearGradient></defs>
            {/* Original schematic body + skeletal landmarks; deliberately illustrative, not diagnostic */}
            <g fill="none" stroke="url(#bodyGlow)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="190" cy="48" r="27" strokeWidth="3"/><path d="M178 77 L166 100 L214 100 L202 77 M166 100 Q190 112 214 100 L218 202 Q190 220 162 202 Z" strokeWidth="3"/>
              <path d="M166 112 L138 127 L116 212 L99 268 M214 112 L242 127 L264 212 L281 268 M172 203 L160 267 L149 342 L143 437 M208 203 L220 267 L231 342 L237 437"/>
              <path d="M163 112 L190 131 L217 112 M190 132 L190 207 M164 208 L190 226 L216 208 M190 225 L170 262 L190 279 L210 262 M170 262 L159 340 M210 262 L221 340 M159 340 L149 437 M221 340 L231 437" strokeWidth="4"/>
              <path d="M135 127 L163 142 M245 127 L217 142 M118 205 L139 212 M262 205 L241 212 M149 437 L132 451 L153 453 M231 437 L248 451 L227 453" strokeWidth="4"/>
            </g>
            {PARTS.map((p) => <g key={p.id} onClick={() => setActive(p)} onKeyDown={e => (e.key === "Enter" || e.key === " ") && setActive(p)} role="button" tabIndex="0" aria-label={`Explore ${p.label}`} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r={active.id === p.id ? 20 : 13} fill={active.id === p.id ? "#01CAB8" : "#d9f5f1"} fillOpacity={active.id === p.id ? .25 : .12} className="transition-all duration-300"/>
              <circle cx={p.x} cy={p.y} r="5" fill={active.id === p.id ? "#01CAB8" : "#e8fbf8"}/>
            </g>)}
          </svg>
          <div className="body-map-labels">{PARTS.map(p=><button key={p.id} type="button" aria-pressed={active.id===p.id} onClick={()=>setActive(p)}>{p.label}</button>)}</div>
          <div className="absolute bottom-7 left-7 flex items-center gap-2 text-xs text-paper/50"><Activity size={15} className="text-[#01CAB8]"/> Illustrative body map · not a diagnosis</div>
        </div>
        <div className="flex flex-col justify-between border-t border-white/10 p-7 md:p-12 lg:border-l lg:border-t-0">
          <div><div className="mb-8 flex items-center justify-between"><span className="rounded-full border border-[#01CAB8]/35 px-4 py-2 text-[11px] uppercase tracking-[.16em] text-[#8be9df]">CARE EXPLORER</span><Bone className="text-[#01CAB8]" size={24}/></div>
            <p className="t-small mb-3 text-white/50">CURRENTLY EXPLORING</p><h3 className="t-h2-black text-paper">{active.label}</h3>
            <div className="mt-10 border-t border-white/15 pt-7"><p className="t-small mb-3 uppercase tracking-[.16em] text-white/50">Common concerns</p><p className="t-base-lg text-paper">{active.issue}</p></div>
            <div className="mt-7"><p className="t-small mb-3 uppercase tracking-[.16em] text-white/50">Explore care options</p><p className="t-base text-paper/75">{active.care}</p></div>
          </div>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"><SiteLink href="/contact-us/?topic=Appointment%20enquiry" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#01CAB8] px-7 text-sm font-medium text-[#052C29] transition hover:bg-[#8be9df]">Book an appointment <ArrowUpRight size={18}/></SiteLink><a href="tel:923332311761" className="text-sm text-paper/70 underline underline-offset-4">Need urgent help? Call us</a></div>
        </div>
      </div>
    </div>
  </section>;
}
