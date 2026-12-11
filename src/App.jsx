import Reveal from "./components/ui/Reveal.jsx";
import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import FacilitiesPage from "./pages/FacilitiesPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import SiteLink from "./components/ui/SiteLink.jsx";

function PageEffects() {
  const location = useLocation();
  const { pathname, hash } = location;
  const initialLocation = useRef(location);
  const lenis = useLenis();
  useEffect(() => {
    function savePosition() {
      try {
        sessionStorage.setItem("reload-position", JSON.stringify([window.location.href, window.scrollY]));
      } catch { /* Storage may be disabled in private browsing. */ }
    }
    window.addEventListener("pagehide", savePosition);
    return () => window.removeEventListener("pagehide", savePosition);
  }, []);
  useEffect(() => {
    const pagePath = pathname.replace(/\/$/, "");
    const metadata = {
      "/about-us": {
        title: "About Us | Bone Care Trauma Centre",
        description: "Discover Bone Care Trauma Centre: patient care, medical facilities, opening hours and emergency enquiries. Your health, our priority.",
      },
      "/our-facilities": {
        title: "Our Facilities | Bone Care Trauma Centre",
        description: "Explore Bone Care Trauma Centre facilities: diagnostics, operation theatres, ICU and HDU, patient rooms, wards and hospital support services.",
      },
      "/contact-us": {
        title: "Contact Us | Bone Care Trauma Centre",
        description: "Contact Bone Care Trauma Centre in Hyderabad, Sindh. Find our phone number, email, opening hours and Google Maps location, or prepare a general enquiry.",
      },
    };
    const page = metadata[pagePath] || {
      title: "Bone Care Trauma Centre — Comprehensive Healthcare, Rooted in Care | Hyderabad",
      description: "Bone Care Trauma Centre — a modern multi-specialty hospital in Hyderabad, Sindh, dedicated to patient care, trauma management and orthopaedic services.",
    };
    document.title = page.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = page.description;
    const frame = requestAnimationFrame(() => {
      if (location !== initialLocation.current) initialLocation.current = null;
      const isReload = location === initialLocation.current &&
        performance.getEntriesByType("navigation")[0]?.type === "reload";
      let savedY;
      if (isReload) {
        try {
          const [url, y] = JSON.parse(sessionStorage.getItem("reload-position")) || [];
          if (url === window.location.href && Number.isFinite(y)) savedY = y;
        } catch { /* Use the route's normal scroll target. */ }
      }
      let target = null;
      try { target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch { /* malformed hash */ }
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(savedY ?? target ?? 0, { immediate: true, force: true });
      } else if (Number.isFinite(savedY)) window.scrollTo(0, savedY);
      else if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [location, pathname, hash, lenis]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-grey text-ink antialiased">
      <PageEffects />
      <Header key={pathname} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/our-facilities" element={<FacilitiesPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="*" element={<main className="px-site pt-40 pb-24 min-h-[70vh]"><Reveal as="h1" className="t-h2">Page not found</Reveal><p className="t-base my-8">This page is not available.</p><SiteLink href="/" className="underline">Return home</SiteLink></main>} />
      </Routes>
      <Footer />
    </div>
  );
}
