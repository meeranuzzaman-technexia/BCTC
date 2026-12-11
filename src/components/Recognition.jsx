import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import SiteLink from "./ui/SiteLink.jsx";
import { RECOGNITION } from "../data/content.js";
import "./recognition.css";

const DEFAULT_LAYOUT = "editorial";

const PANELS = [
  {
    id: "care",
    label: "Care",
    text: "Orthopaedic and trauma care sit alongside diagnostics, surgery and rehabilitation support at Bone Care Trauma Centre.",
    link: "/our-facilities/",
    action: "Explore our facilities",
  },
  {
    id: "journey",
    label: "Our journey",
    text: "Established in 2001 with 12 beds, Bone Care has grown into a multi-specialty hospital. Capacity was reported as 89 beds in 2023.",
    link: "/about-us/",
    action: "Discover our story",
  },
  {
    id: "recognition",
    label: "Recognition",
    text: RECOGNITION.text,
    note: "For current licensing details, please contact the hospital directly.",
    link: "/contact-us/",
    action: "Contact the hospital",
  },
];

const PHOTOS = {
  care: {
    src: "/media/3.webp",
    alt: "Surgical team at work at Bone Care Trauma Centre",
    caption: "Operating theatre",
    className: "story-photo-main",
  },
  recognition: {
    src: "/media/Frame 8.webp",
    alt: "Illuminated Bone Care sign on the hospital exterior",
    caption: "Hospital exterior",
    className: "story-photo-building",
  },
  journey: {
    src: "/media/1.webp",
    alt: "Reception and patient waiting area at Bone Care",
    caption: "Reception",
    className: "story-photo-reception",
  },
};

const FACTS = [
  { label: "Years of care", value: 25 },
  { label: "Hospital beds in 2023", value: 89 },
  { label: "Emergency cover", value: 24, suffix: "/7" },
];

const easeOut = [0.16, 1, 0.3, 1];

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const riseIn = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeOut },
  },
};

function AnimatedFact({ value, suffix = "", start, delay, reduceMotion }) {
  const counter = useMotionValue(0);
  const digits = String(value).length;
  const displayValue = useTransform(counter, (latest) =>
    String(Math.round(latest))
  );

  useEffect(() => {
    if (reduceMotion || !start) return;

    const animation = animate(counter, value, {
      duration: 1.6,
      delay,
      ease: [0.25, 0.8, 0.3, 1],
    });

    return () => animation.stop();
  }, [counter, value, start, delay, reduceMotion]);

  return (
    <dd>
      <span className="story-sr-only">
        {value}{suffix}
      </span>

      <span className="story-fact-number" aria-hidden="true">
        <span className="story-fact-digits" style={{ minWidth: `${digits}ch` }}>
          {reduceMotion ? value : <motion.span>{displayValue}</motion.span>}
        </span>
        {suffix}
      </span>
    </dd>
  );
}

function StoryPhoto({ selectedPanel }) {
  const [visible, setVisible] = useState(selectedPanel);
  const [incoming, setIncoming] = useState(null);
  useEffect(() => {
    if (selectedPanel === visible) {
      setIncoming(null);
      return;
    }
    let cancelled = false;
    const image = new Image();
    image.src = PHOTOS[selectedPanel].src;
    image.decode().then(() => {
      if (!cancelled) setIncoming(selectedPanel);
    }).catch(() => {
      // Keep the current photo if the replacement cannot be decoded.
    });
    return () => { cancelled = true; };
  }, [selectedPanel, visible]);

  const photo = PHOTOS[visible];
  return (
    <figure className={`story-photo ${photo.className}`}>
      <img src={photo.src} alt={photo.alt} loading="lazy" />
      {incoming && (
        <img
          key={incoming}
          src={PHOTOS[incoming].src}
          alt=""
          className="story-photo-incoming"
          onAnimationEnd={() => {
            setVisible(incoming);
            setIncoming(null);
          }}
        />
      )}
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export default function Recognition() {
  const layout = new URLSearchParams(window.location.search).get("recognition") || DEFAULT_LAYOUT;
  const [selectedPanel, setSelectedPanel] = useState("care");
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const factsRef = useRef(null);
  const [activePanel, setActivePanel] = useState("care");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (layout !== "editorial") return;
    const track = trackRef.current;
    const stage = stageRef.current;
    let pinTop = 0;
    let travel = 1;
    function update() {
      const progress = (pinTop - track.getBoundingClientRect().top) / travel;
      const index = Math.max(0, Math.min(PANELS.length - 1, Math.floor(progress * PANELS.length)));
      setSelectedPanel(PANELS[index].id);
    }
    function measure() {
      pinTop = Math.min(72, window.innerHeight - stage.offsetHeight - 12);
      stage.style.top = `${pinTop}px`;
      travel = Math.max(1, track.offsetHeight - stage.offsetHeight);
      update();
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [layout]);

  const factsInView = useInView(factsRef, {
    once: true,
    amount: 0.3,
  });

  function togglePanel(id) {
    setSelectedPanel(id);
    setActivePanel((current) => (current === id ? null : id));
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="recognition"
        className="hospital-story"
        data-layout={layout}
        aria-labelledby="recognition-heading"
      >
        <div className="story-track" ref={trackRef}>
          <div className="story-stage" ref={stageRef}>
            <motion.header
              className="story-header"
              variants={stagger}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="story-origin">Established 2001 <span aria-hidden="true">/</span> Hyderabad, Sindh</p>
              <motion.h2
                id="recognition-heading"
                className="story-title"
                variants={riseIn}
              >
                {RECOGNITION.title}
              </motion.h2>

            </motion.header>

            <StoryPhoto selectedPanel={selectedPanel} />

            <div className="story-topics">
              {PANELS.map((panel, index) => {
                if (layout === "editorial") {
                  const current = selectedPanel === panel.id;
                  return (
                    <article key={panel.id} className="story-chapter" aria-hidden={!current} inert={!current}>
                      <h3>{panel.label}</h3>
                      <div className="story-topic-body">
                        <p>{panel.text}</p>
                        {panel.note && <p className="story-note">{panel.note}</p>}
                        <SiteLink href={panel.link} className="story-link">
                          {panel.action}<ArrowUpRight size={16} aria-hidden="true" />
                        </SiteLink>
                      </div>
                    </article>
                  );
                }
                const isOpen = activePanel === panel.id;
                const buttonId = `story-button-${panel.id}`;
                const panelId = `story-panel-${panel.id}`;

                return (
                  <motion.div
                    key={panel.id}
                    className="story-topic"
                    data-open={isOpen}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: easeOut,
                    }}
                  >
                    <h3 className="story-topic-heading">
                      <button
                        id={buttonId}
                        type="button"
                        className="story-topic-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => togglePanel(panel.id)}
                      >
                        <span>{panel.label}</span>
                        <span className="story-toggle" aria-hidden="true" />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      className="story-panel"
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      ref={(element) => {
                        if (element) element.inert = !isOpen;
                      }}
                    >
                      <div className="story-panel-clip">
                        <div className="story-topic-body">
                          <p>{panel.text}</p>

                          {panel.note && (
                            <p className="story-note">{panel.note}</p>
                          )}

                          <SiteLink href={panel.link} className="story-link">
                            {panel.action}
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </SiteLink>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        <motion.dl
          ref={factsRef}
          className="story-facts"
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          animate={factsInView || reduceMotion ? "visible" : "hidden"}
        >
          {FACTS.map((fact, index) => (
            <motion.div key={fact.label} variants={riseIn}>
              <dt>{fact.label}</dt>
              <AnimatedFact
                value={fact.value}
                suffix={fact.suffix}
                start={factsInView}
                delay={index * 0.14}
                reduceMotion={reduceMotion}
              />
            </motion.div>
          ))}
        </motion.dl>

      </section>
    </MotionConfig>
  );
}
