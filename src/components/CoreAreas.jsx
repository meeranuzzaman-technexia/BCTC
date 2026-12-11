import Reveal from "./ui/Reveal.jsx";
import SplitText from "./ui/SplitText.jsx";
import ArrowButton from "./ui/ArrowButton.jsx";
import ImageCard from "./ui/ImageCard.jsx";
import { CORE_AREAS } from "../data/content.js";

/**
 * SECTION 4 — Core Areas of Care
 * Heading + tagline smoothly reveal on section scroll; cards run in an
 * infinite marquee.
 */
export default function CoreAreas() {
  return (
    <section
      id="core-areas"
      data-logo="colored"
      className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden bg-paper"
    >
      <div className="px-site pt-20">
        {/* Heading row — smooth reveal on scroll */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SplitText
            as="h2"
            lines={CORE_AREAS.title}
            className="t-h2-black max-w-[16ch] text-ink"
          />
          <Reveal delay={0.25} className="lg:max-w-[36ch]" y={40}>
            <p className="t-base-lg text-ink/80">{CORE_AREAS.tagline}</p>
          </Reveal>
        </div>
      </div>

      <div className="marquee mt-10 w-full overflow-hidden md:mt-14">
        <div className="marquee-track" style={{ animationDuration: "22s" }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex" aria-hidden={dup === 1}>
              {CORE_AREAS.cards.map((card) => (
                <ImageCard key={`${dup}-${card.n}`} item={card} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-site mt-10 flex justify-center pb-10">
        <ArrowButton variant="dark" size="lg" href="#facilities">
          {CORE_AREAS.cta}
        </ArrowButton>
      </div>
    </section>
  );
}
