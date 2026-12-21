import posthog from "posthog-js";

// The project key is public by design: it can only send events, not read them.
// Clicks on server-rendered links are tracked through data-track attributes (see instrumentation-client.ts);
// track() covers events that happen in client components without a link to click.
// Both come from the build environment: .env.local on your machine, a GitHub Actions variable for the live site.
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

type AnalyticsEvent =
  | { name: "project_opened"; props: { project: string } }
  | { name: "work_searched"; props: Record<string, never> }
  | { name: "theme_toggled"; props: { theme: "light" | "dark" } };

export function track({ name, props }: AnalyticsEvent) {
  if (!posthog.__loaded) return;
  posthog.capture(name, props);
}
