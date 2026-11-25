import type { Metadata } from "next";
import { site } from "@/lib/site-config";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = site.url ? `${site.url}${path === "/" ? "" : path}` : undefined;
  return {
    title, description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: { title, description, type: "website", siteName: site.name, ...(url ? { url } : {}) },
    twitter: { card: "summary", title, description },
  };
}

export const serviceFaqs = [
  ["Do you work with clients in the US, Europe and Australia?", "Yes. EDIFX Studios provides remote video editing for real estate professionals, event teams, brands and creators in the United States, Europe and Australia. Share your footage, brief, target audience and deadline online; we agree on the scope and review process before editing begins."],
  ["What does real estate video editing include?", "We edit property walkthroughs, interior and exterior footage, and real estate reels. The edit brings together purposeful pacing, cinematic color grading, smooth transitions and sound design to present the property clearly. Branding and delivery formats are agreed in your brief."],
  ["What types of event videos can you edit?", "We shape footage from live events, brand events and celebrations into highlight films and promotional edits. The focus is on key moments, audience reactions, atmosphere and selected live audio, with versions tailored to your agreed platforms."],
  ["How do pricing, delivery and revisions work?", "Choose a monthly Content Partner package, a Dedicated Editor, or a custom project. Share your footage volume, desired video lengths, formats and deadline so we can confirm the scope. The Content Partner package includes up to two revision rounds per video; other revision arrangements follow the chosen package or project agreement."],
] as const;

export function businessSchema() {
  const base = site.url || "";
  const organizationId = `${base}/#organization`;
  const areaServed = [
    { "@type": "Country", name: "United States" },
    { "@type": "Place", name: "Europe" },
    { "@type": "Country", name: "Australia" },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": organizationId, name: site.name,
        ...(site.url ? { url: site.url, logo: `${site.url}${site.logo}` } : {}),
        ...(site.email ? { email: site.email } : {}),
        description: site.description, areaServed },
      ...[
        ["real-estate-video-editing", "Real Estate Video Editing", "Property walkthroughs, real estate reels, cinematic color grading, transitions and sound design."],
        ["event-video-editing", "Event Video Editing", "Event highlight films and promotional edits combining key moments, audience reactions, music and live audio."],
        ["youtube-video-editing", "YouTube Video Editing", "Video editing for creators, including pacing, captions, sound design and color correction."],
      ].map(([slug, name, description]) => ({
        "@type": "Service", "@id": `${base}/#${slug}-service`, name,
        serviceType: name, description, provider: { "@id": organizationId }, areaServed,
        ...(site.url ? { url: `${site.url}/portfolio#${slug}` } : {}),
      })),
    ],
  };
}
