import posthog from "posthog-js";

// The project key is public by design: it can only send events, not read them.
export const POSTHOG_KEY = "";
export const POSTHOG_HOST = "https://eu.i.posthog.com";

type AnalyticsEvent =
  | { name: "resume_downloaded"; props: { lang: "th" | "en"; location: "hero" | "contact" } }
  | { name: "project_opened"; props: { project: string } }
  | { name: "contact_clicked"; props: { channel: string } };

export function track({ name, props }: AnalyticsEvent) {
  if (!posthog.__loaded) return;
  posthog.capture(name, props);
}
