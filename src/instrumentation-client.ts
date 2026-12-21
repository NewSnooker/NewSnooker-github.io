import posthog from "posthog-js";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/lib/analytics";

const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);

if (POSTHOG_KEY && !isLocal) {
  try {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      // Keeps nothing in cookies or localStorage: every page load is a new anonymous visit.
      persistence: "memory",
      person_profiles: "identified_only",
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: false,
      // Off here as well, so turning them on in the PostHog dashboard cannot collect more than the privacy page says.
      enable_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      respect_dnt: true,
      capture_exceptions: false,
      advanced_disable_flags: true,
      disable_web_experiments: true,
    });

    // Server-rendered links carry data-track attributes instead of their own click handlers.
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-track]") : null;
      if (!target?.dataset.track) return;
      const props: Record<string, string> = {};
      for (const [key, value] of Object.entries(target.dataset)) {
        if (key.startsWith("track") && key !== "track" && value) {
          props[key.charAt(5).toLowerCase() + key.slice(6)] = value;
        }
      }
      posthog.capture(target.dataset.track, props);
    });
  } catch {
    // Analytics must never break the page.
  }
}
