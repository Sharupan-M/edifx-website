const domain = (process.env.NEXT_PUBLIC_SITE_URL || "https://edifxstudios.com").replace(/\/$/, "");
export const site = {
  name: "EDIFX Studios",
  title: "Real Estate & Event Video Editing | EDIFX Studios",
  description:
    "Real estate and event video editing for clients in the US, Europe and Australia. Cinematic property films, event highlights and social reels by EDIFX Studios.",
  url: domain || undefined,
  indexable:
    !!domain &&
    process.env.SITE_INDEXABLE === "true" &&
    process.env.VERCEL_ENV !== "preview",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "mredifx@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "94741300401",
  logo: "/brand/edifx-wordmark-black.svg",
  logoWhite: "/brand/edifx-wordmark-white.svg",
  showreel: process.env.NEXT_PUBLIC_SHOWREEL_URL || "/videos/showreel.mp4", // Approved video path or direct video URL.
};
