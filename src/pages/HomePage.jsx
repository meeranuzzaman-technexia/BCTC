// ---------------------------------------------------------------------------
// Bone Care Trauma Centre — Home page
// Content source: Bone_Care_Trauma_Centre_Website_Content_Maven.pdf (Page 01)
//
// Sections from the previous site that do NOT exist in the document have been
// commented out (not deleted) — re-enable by uncommenting the import and the
// matching <Component /> line below.
// ---------------------------------------------------------------------------

// import { WaitlistProvider } from "./context/WaitlistContext.jsx"; // waitlist flow not in document
import Hero from "../components/Hero.jsx";
import Overview from "../components/Overview.jsx";
import CoreAreas from "../components/CoreAreas.jsx";
// import WhatIf from "../components/WhatIf.jsx";           // not in document — removed
// import HealthHub from "../components/HealthHub.jsx";     // dashboard not in document — removed
// import Conditions from "../components/Conditions.jsx";   // health-conditions grid not in document — removed
// import CareModes from "../components/CareModes.jsx";     // not in document — removed
import FacilitiesOrbit from "../components/FacilitiesOrbit.jsx";
// import Timeline from "../components/Timeline.jsx";       // not in document — removed
import Recognition from "../components/Recognition.jsx";
// import FAQ from "../components/FAQ.jsx";                 // FAQ not in document — removed
import Doctors from "../components/Doctors.jsx";
import CTA from "../components/CTA.jsx";
// import WaitlistModal from "../components/WaitlistModal.jsx"; // waitlist flow not in document — removed

export default function HomePage() {
  return (
    // <WaitlistProvider> // waitlist flow not in document
    <div className="min-h-screen bg-grey text-ink antialiased">
      <main>
        <Hero />
        <Recognition />
        <Overview />
        <CoreAreas />

        {/* Facilities: sticky, apne file mein -mb-[100svh] hai */}
        <FacilitiesOrbit />
        <Doctors />
        <CTA />
      </main>
      {/* <WaitlistModal /> */}
    </div>
    // </WaitlistProvider>
  );
}
