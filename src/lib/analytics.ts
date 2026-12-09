/**
 * Starts PostHog product analytics only when the build provides a project key
 * (VITE_POSTHOG_KEY, set on the hosting provider). Local development, tests and
 * participant builds have no key, so they make no analytics requests and never
 * download the PostHog library (it is loaded as a separate chunk on demand).
 *
 * Privacy: autocapture records page views and clicks on links and buttons only.
 * Typed values, form contents and session recordings are never collected, and
 * elements marked with the `ph-no-capture` class are skipped entirely.
 */
export function initAnalytics() {
  const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
  if (!key) return;

  void import("posthog-js").then(({ default: posthog }) => {
    posthog.init(key, {
      api_host:
        (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || "https://eu.i.posthog.com",
      capture_pageview: "history_change",
      autocapture: {
        dom_event_allowlist: ["click"],
        element_allowlist: ["a", "button"],
      },
      disable_session_recording: true,
      persistence: "localStorage",
    });
  });
}
