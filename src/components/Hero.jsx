import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ArrowButton from "./ui/ArrowButton.jsx";
import SiteLink from "./ui/SiteLink.jsx";
import SplitText from "./ui/SplitText.jsx";
// import HeroDoctorFinder from "./HeroDoctorFinder.jsx";
import { CONTACT, HERO, MEDIA } from "../data/content.js";
import "../hero-scroll.css";

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const frameScale = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    [1, 0.98, 0.95]
  );
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const frameRadius = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const backgroundFilter = useTransform(
    scrollYProgress,
    [0, 0.58, 1],
    ["blur(0px)", "blur(3px)", "blur(9px)"]
  );

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [1, 0.8, 0.08]
  );
  const contentFilter = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(0px)", "blur(2px)"]
  );

  return (
    <section
      ref={heroRef}
      id="home"
      data-theme="dark"
      data-logo="colored"
      className="hero-scroll-section relative z-30 w-full"
      style={{ height: reduceMotion ? "100svh" : "160svh" }}
    >
      <div className="hero-scroll-stage">
        <motion.div
          className="hero-scroll-frame"
          style={
            reduceMotion
              ? undefined
              : { scale: frameScale, y: frameY, borderRadius: frameRadius }
          }
        >
          <motion.div
            className="absolute inset-0 overflow-hidden"
            style={reduceMotion ? undefined : { filter: backgroundFilter }}
          >
            <video
              className="h-full w-full object-cover object-[72%_center] md:object-[62%_center] lg:object-center"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src={MEDIA.heroVideo} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-black/40 lg:bg-black/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
          </motion.div>

          <motion.div
            className="hero-fit px-site relative z-10 flex h-full min-h-screen w-full flex-col items-center justify-center pt-[clamp(84px,9vw,150px)] pb-[max(96px,calc(env(safe-area-inset-bottom,0px)+64px))] text-center lg:items-stretch lg:justify-start lg:pb-[max(56px,calc(env(safe-area-inset-bottom,0px)+32px))] lg:text-left"
            style={
              reduceMotion
                ? undefined
                : { y: contentY, opacity: contentOpacity, filter: contentFilter }
            }
          >
            <div className="hero-content-left">
              {HERO.label && (
                <motion.p
                  className="t-small mb-4 pt-5 text-center font-medium uppercase tracking-[0.18em] text-paper/85 sm:pt-0 lg:text-left"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease }}
                >
                  {HERO.label}
                </motion.p>
              )}

              <SplitText
                as="h1"
                lines={HERO.title}
                delay={0.25}
                className="t-h1 mx-auto max-w-[14ch] text-center text-paper lg:mx-0 lg:text-left"
              />

              <div className="hero-bottom contents lg:mt-auto lg:flex lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                <motion.p
                  className="hero-subcopy t-base-lg mx-auto mt-6 max-w-[46ch] text-center text-paper/90 lg:mx-0 lg:mt-0 lg:text-left"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.55, ease }}
                >
                  {HERO.sub}
                </motion.p>

                <motion.div
                  className="hero-ctas mt-8 flex w-full items-center justify-center gap-2.5 md:gap-4 lg:mt-0 lg:w-auto lg:shrink-0"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.75, ease }}
                >
                  <ArrowButton
                    variant="white"
                    size="md"
                    href="#doctors"
                  >
                    Find a Doctor
                  </ArrowButton>

                  <SiteLink
                    href={CONTACT.mobileHref}
                    className="hero-cta-secondary t-small inline-flex h-[48px] items-center justify-center whitespace-nowrap rounded-full border border-[#01CAB8]/70 px-5 font-medium tracking-[0.015em] text-[#01CAB8] transition-colors duration-300 hover:bg-[#01CAB8] hover:text-[#052C29]"
                  >
                    {HERO.secondary}
                  </SiteLink>
                </motion.div>
              </div>
            </div>

            {/* <HeroDoctorFinder /> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
