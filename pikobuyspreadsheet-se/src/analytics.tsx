import {useEffect, useState} from "react";

const measurementId = "G-JLMLREF1K2";
const storageKey = "pikobuy-se-analytics";
const isProduction = ["pikobuyspreadsheet.se", "www.pikobuyspreadsheet.se"].includes(location.hostname);
type Choice = "granted" | "denied";
type GoogleTagWindow = Window & {dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void};

function startAnalytics() {
  if (document.getElementById("website-analytics")) return;
  const tagWindow = window as GoogleTagWindow;
  tagWindow.dataLayer ??= [];
  tagWindow.gtag = function () { tagWindow.dataLayer?.push(arguments); };
  tagWindow.gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  tagWindow.gtag("consent", "update", {analytics_storage: "granted"});
  tagWindow.gtag("js", new Date());
  tagWindow.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });
  const tag = document.createElement("script");
  tag.id = "website-analytics";
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}

function storedChoice(): Choice | null {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function AnalyticsPreferences({locale}: {locale: string}) {
  const [choice, setChoice] = useState(storedChoice);
  const [open, setOpen] = useState(isProduction && !choice);
  const swedish = locale === "sv-SE";
  const label = swedish ? "Analysinställningar" : "Analytics preferences";

  useEffect(() => {
    if (isProduction && choice === "granted") startAnalytics();
  }, [choice]);

  if (!isProduction) return null;

  function choose(value: Choice) {
    try { localStorage.setItem(storageKey, value); } catch { /* Use the choice for this page. */ }
    const tagWindow = window as GoogleTagWindow;
    if (value === "denied" && tagWindow.gtag) {
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
      tagWindow.gtag("consent", "update", {analytics_storage: "denied"});
    }
    if (value === "granted" && tagWindow.gtag) {
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = false;
      tagWindow.gtag("consent", "update", {analytics_storage: "granted"});
    }
    setChoice(value);
    setOpen(false);
  }

  return <>
    <button className="analytics-settings" type="button" onClick={() => setOpen(true)}>{label}</button>
    {open && <aside className="analytics-notice" aria-label={label}>
      <p lang={swedish ? "sv" : "en"}>
        {swedish ? "Tillåt Google Analytics för att hjälpa oss förstå hur webbplatsen används."
          : "Allow Google Analytics to help us understand how the site is used."}
      </p>
      <div>
        <button type="button" onClick={() => choose("denied")}>{swedish ? "Avböj analys" : "Decline analytics"}</button>
        <button type="button" onClick={() => choose("granted")}>{swedish ? "Tillåt analys" : "Allow analytics"}</button>
      </div>
    </aside>}
  </>;
}
