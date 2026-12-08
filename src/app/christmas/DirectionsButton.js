"use client";

export default function DirectionsButton() {
  function trackDirections() {
    if (typeof window.gtag === "function") {
      window.gtag("event", "christmas_directions_click", { event_category: "engagement" });
    }
  }

  return (
    <a
      href="https://www.google.com/maps/dir/?api=1&destination=3650+N+Owyhee+Storm+Ave%2C+Meridian%2C+ID+83646"
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackDirections}
      className="inline-block rounded-full bg-[#a51c27] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#81151e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a51c27]"
    >
      Get Directions
    </a>
  );
}
