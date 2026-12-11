import Reveal from "./ui/Reveal.jsx";
import { useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import ArrowButton from "./ui/ArrowButton.jsx";
import { FACILITIES } from "../data/content.js";
import "./facilities-orbit.css";

const ENTRY_VIEWPORT = 0.25;
const ROT_START = 0;
const ROT_END = 0.96;
const SNAP = { duration: 0.45, ease: [0.16, 1, 0.3, 1] };

function OrbitItem({ item, i, total, active, onSelect }) {
  const step = 360 / total;
  const selected = active === i;
  return (
    <div className="facility-orbit-node-position" style={{ transform: `rotate(${i * step}deg) translateY(calc(var(--orbit-size) / -2))` }}>
      <button type="button" className={`facility-orbit-node ${selected ? "is-active" : ""}`} onClick={() => onSelect(i)} aria-label={`Show ${item.title}`} aria-pressed={selected}>
        <span className="facility-orbit-dot" aria-hidden="true"/>
      </button>
    </div>
  );
}

export default function FacilitiesOrbit() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const items = FACILITIES.cards;
  const n = items.length;
  const step = 360 / n;
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: [`start ${ENTRY_VIEWPORT}`, "end end"] });

  const progress = useTransform(scrollYProgress, [ROT_START, ROT_END], [0, 1], { clamp: true });
  const scrollRotation = useTransform(scrollYProgress, [ROT_START, ROT_END], [0, -step * (n - 1)], { clamp: true });
  const smoothedRotation = useSpring(scrollRotation, { stiffness: 75, damping: 24, mass: 0.7 });
  const staticRotation = useMotionValue(0);
  const rotate = reduceMotion ? staticRotation : smoothedRotation;

  useMotionValueEvent(smoothedRotation, "change", value => {
    if (reduceMotion) return;
    const index = Math.min(n - 1, Math.max(0, Math.round(-value / step)));
    if (index !== active) setActive(index);
  });

  const selectItem = index => {
    if (reduceMotion) {
      setActive(index);
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const viewport = document.documentElement.clientHeight;
    const trackTop = window.scrollY + track.getBoundingClientRect().top - viewport * ENTRY_VIEWPORT;
    const scrollableDistance = Math.max(0, track.offsetHeight - viewport * (1 - ENTRY_VIEWPORT));
    const itemProgress = ROT_START + (index / Math.max(1, n - 1)) * (ROT_END - ROT_START);
    window.scrollTo({ top: trackTop + scrollableDistance * itemProgress, behavior: "smooth" });
  };

  return (
    <section id="facilities" data-logo="colored" className="facilities-orbit-section" aria-labelledby="facilities-orbit-heading">
      <div className="facilities-orbit-intro">
        <span className="facilities-orbit-kicker">BONE CARE TRAUMA CENTRE · HYDERABAD</span>
        <Reveal as="h2" id="facilities-orbit-heading">{FACILITIES.title}</Reveal>
        <p>{FACILITIES.sub}</p>
      </div>

      <div ref={trackRef} className="facilities-orbit-track" style={reduceMotion ? { height: "100svh" } : undefined}>
        <div className="facilities-orbit-stage sticky top-0 h-[100svh] w-full overflow-hidden">
          <div className="facilities-orbit-anchor">
            <motion.div className="facilities-orbit-scene" initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={SNAP}>
              <div className="facilities-orbit-ring">
                <motion.div className="facilities-orbit-outline" style={{ rotate }} aria-hidden="true" />
                {items.map((item, i) => <OrbitItem key={item.n} item={item} i={i} total={n} active={active} onSelect={selectItem}/>)}
                <div className="facilities-orbit-center-wrap">
                  <motion.div className="facilities-orbit-center" key={items[active]?.n} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={SNAP}>
                    <h3>{items[active]?.title}</h3>
                    <p>{items[active]?.desc}</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="facilities-orbit-cta"><ArrowButton variant="dark" size="md" href="/our-facilities/">{FACILITIES.cta}</ArrowButton></div>
          <div className="facilities-orbit-progress">
            <span>{String(active + 1).padStart(2, "0")}</span><span className="facilities-orbit-progress-line"><motion.i style={{ scaleX: progress, transformOrigin: "left" }}/></span><span>{String(n).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
