const domain = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const site = {
  name: "EDIFX Visual Production",
  title: "EDIFX | Real Estate Video Editing & Visual Production",
  description:
    "Cinematic video editing for real estate, brands and content creators. Explore EDIFX real estate edits, YouTube videos, product videos and social reels.",
  url: domain || undefined,
  indexable:
    !!domain &&
    process.env.SITE_INDEXABLE === "true" &&
    process.env.VERCEL_ENV !== "preview",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "94741300401",
  logo: "/brand/edifx-studios-transparent.png",
  showreel: process.env.NEXT_PUBLIC_SHOWREEL_URL || "", // Approved video path or direct video URL.
};
