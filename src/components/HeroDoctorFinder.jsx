import { useState } from "react";
import ArrowSwapIcon from "./ui/ArrowSwapIcon.jsx";

export default function HeroDoctorFinder() {
  const [query, setQuery] = useState("");

  const findDoctor = (event) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("bctc:doctor-search", { detail: query.trim() }));
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <form className="hero-doctor-finder" onSubmit={findDoctor} aria-label="Find a doctor">
      <label htmlFor="hero-doctor-query">Find a specialist</label>
      <div className="hero-doctor-finder-control">
        <input
          id="hero-doctor-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Specialty or concern"
          aria-label="Search by specialty or concern"
          maxLength={120}
        />
        <button className="arrow-swap-trigger" type="submit" aria-label="Find a doctor">
          <ArrowSwapIcon size={36} />
        </button>
      </div>
    </form>
  );
}
