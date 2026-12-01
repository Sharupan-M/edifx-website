export const expertise = [
  {
    slug: "real-estate-video-editing",
    title: "Real Estate Video Editing",
    headline: "MAKE EVERY SPACE FEEL LIKE HOME.",
    image: "villa",
    alt: "Modern villa overlooking a swimming pool",
    intro:
      "A property film should do more than show rooms. It should help viewers understand the space, feel its atmosphere, and imagine life inside it.",
    why: "WHY REAL ESTATE IS OUR SPECIALTY.",
    story:
      "Real estate is the primary focus of EDIFX. Our approach puts the property first: its architecture, the flow between rooms, the quality of light, and the details that give it character. We shape your footage into a deliberate visual journey, connecting wide views with thoughtful close-ups so the edit feels like an invitation to explore.",
    points: [
      [
        "A sense of space",
        "We sequence exterior, interior and detail footage so viewers can follow the property naturally.",
      ],
      [
        "Color with intention",
        "Balanced exposure and considered color help rooms feel inviting while respecting the property’s real appearance.",
      ],
      [
        "Rhythm that fits the home",
        "Movement, music and sound are shaped around the atmosphere of each property, from calm interiors to energetic short-form tours.",
      ],
    ],
    projects: [
      ["Modern Villa", "Cinematic property film", "villa"],
      ["Luxury Interior", "Interior showcase", "interior"],
      ["Property Tour", "Architecture and lifestyle", "property"],
    ],
  },
  {
    slug: "youtube-video-editing",
    title: "YouTube Video Editing",
    headline: "GIVE YOUR STORY A REASON TO KEEP WATCHING.",
    image: "creator",
    alt: "Camera equipment for producing video content",
    intro:
      "From the first hook to the closing thought, make your channel’s ideas clear, compelling and unmistakably yours.",
    why: "EDITING THAT UNDERSTANDS YOUR CHANNEL.",
    story:
      "We build each edit around the story you want to tell and the audience you want to reach. The goal is purposeful pacing: trimming repetition, clarifying ideas and using supporting visuals where they add meaning. Your voice remains at the center of the video.",
    points: [
      [
        "A stronger opening",
        "Shape the opening around a clear question, idea or moment that gives the viewer a reason to stay.",
      ],
      [
        "Pacing with purpose",
        "Balance talking segments, B-roll and graphics without overwhelming the story.",
      ],
      [
        "A consistent identity",
        "Carry your visual language through titles, transitions and recurring series.",
      ],
    ],
    projects: [
      ["Kids for Kids Daycare", "Daycare reel", "kids-daycare"],
      ["Oxford Academy", "Daycare walkthrough", "oxford-academy"],
      ["Innovative Turf Solutions", "Brand reel", "innovative-turf"],
      ["Innovative Turf Solutions — Premium Commercial", "Brand commercial", "turf-premium-commercial"],
    ],
  },
  {
    slug: "event-video-editing",
    title: "Event Video Editing",
    headline: "THE MOMENT ENDS. THE FEELING STAYS.",
    image: "event",
    alt: "Crowd gathered at a live event with vibrant lighting",
    intro:
      "Bring the energy, atmosphere and human moments of your event together in a film worth returning to.",
    why: "MORE THAN A COLLECTION OF HIGHLIGHTS.",
    story:
      "We connect the moments that give an event its character: anticipation, reactions, performances and the details between them. The edit follows an emotional arc, blending atmosphere with key moments to tell the story of the occasion.",
    points: [
      [
        "An emotional arc",
        "Build a beginning, a sense of momentum and a memorable closing moment.",
      ],
      [
        "People and atmosphere",
        "Balance wide scenes with personal reactions and small details.",
      ],
      [
        "Music and live sound",
        "Combine the soundtrack with selected live audio to preserve the feeling of being there.",
      ],
    ],
    projects: [
      ["2026 Championship Rodeo", "Lindale Chamber of Commerce · 30-second event film", "championship-rodeo"],
      ["Company", "Event film", "company-event"],
    ],
  },
  {
    slug: "ai-video-creation",
    title: "AI Video Creation",
    headline: "IMAGINE FURTHER. CREATE WITH INTENTION.",
    image: "abstract",
    alt: "Abstract flowing color and light used as creative concept imagery",
    intro:
      "Creative editing, visual experiments and AI-assisted projects, each guided by a clear creative direction. Project labels distinguish editing work from AI explorations.",
    why: "CREATIVE DIRECTION COMES FIRST.",
    story:
      "AI is part of the production toolkit. We start with your idea, develop a visual direction, and bring selected material together through editing, color and sound. Outputs are reviewed for consistency and suitability; what is achievable depends on the brief, available tools and supplied assets.",
    points: [
      [
        "Concept-led visuals",
        "Build a clear mood, narrative and shot direction before producing material.",
      ],
      [
        "A considered finish",
        "Select and refine outputs to support the story rather than relying on novelty alone.",
      ],
      [
        "Transparent creative choices",
        "Agree where generated imagery is appropriate and review limitations before defining the project scope.",
      ],
    ],
    projects: [
      ["Giannis", "AI & creative exploration", "giannis"],
      ["Showhomes Viral Reel", "Creative reel · Video editing", "showhomes-viral-reel"],
    ],
  },
] as const;

// Add approved YouTube links, direct video URLs or /videos/... paths, keyed by "service-slug/Project Title".
export const projectVideos: Record<string, string> = {
  "event-video-editing/2026 Championship Rodeo": "https://www.dropbox.com/scl/fi/ly40ba50bdhdd1nd26rhk/2026-Championship-Rodeo-Lindale-Chamber-of-Commerce-30s.mp4?rlkey=yc742ylgnt7tzjypdxc6yn8sq&raw=1",
  "event-video-editing/Company": "https://www.dropbox.com/scl/fi/6u6o5ulo3yjfoqvw9ipo2/company.mp4?rlkey=fb61ylw9ityrwxnrfibgkc5tb&raw=1",
  "youtube-video-editing/Kids for Kids Daycare": "https://www.dropbox.com/scl/fi/4ahwt1cglk80b9pavmv8c/Kids-for-Kids-Daycare-Vertical.mp4?rlkey=t6t8gx3m76df9bkf4o0s90f0y&raw=1",
  "social-media/Kids for Kids Daycare": "https://www.dropbox.com/scl/fi/4ahwt1cglk80b9pavmv8c/Kids-for-Kids-Daycare-Vertical.mp4?rlkey=t6t8gx3m76df9bkf4o0s90f0y&raw=1",
  "social-media/Showhomes — Marisa’s Story": "https://www.dropbox.com/scl/fi/vqud1atz6xrv0upzyng5a/Showhomes-Marisa-s-Story.mp4?rlkey=fkgarr5ky28v7r48d70wuz3k8&raw=1",
  "social-media/Showhomes — Marisa’s Story 2": "https://www.dropbox.com/scl/fi/vi7se0f9nxcxezyoeljh2/Showhomes-Marisa-s-Story-2.mp4?rlkey=zmm7d815ibmaech2eyfwio103&raw=1",
  "youtube-video-editing/Innovative Turf Solutions — Premium Commercial": "https://www.dropbox.com/scl/fi/ms24cmhfgozn244vuvcm3/Innovative-Turf-Solutions-Premium-Commercial.mp4?rlkey=kan8m951ufw15r9po6hn8xzer&raw=1",
  "youtube-video-editing/Oxford Academy": "https://www.dropbox.com/scl/fi/mc5nah5ygfoz9pw8wa975/Oxford-Academy-video-walkthrough.mp4?rlkey=hmgw7y43b87bb5hp7xc3mclj7&raw=1",
  "youtube-video-editing/Innovative Turf Solutions": "https://www.dropbox.com/scl/fi/u846t32cox7w9v19pgcne/Innovative-Turf-Solutions-Reel.mp4?rlkey=nygt9278eovhasznd4ztxfjdy&raw=1",
  "social-media/Innovative Turf Solutions": "https://www.dropbox.com/scl/fi/u846t32cox7w9v19pgcne/Innovative-Turf-Solutions-Reel.mp4?rlkey=nygt9278eovhasznd4ztxfjdy&raw=1",
  "ai-video-creation/Showhomes Viral Reel": "https://www.dropbox.com/scl/fi/g0akjp712tzfhwj8zibit/Showhomes-viral-reel.mp4?rlkey=j3jucaogdbe10ptkktkwhlmbc&raw=1",
  "ai-video-creation/Giannis": "https://www.dropbox.com/scl/fi/iu6mr6td44vv0qlnjp2tc/Giannis.mp4?rlkey=nps0w5qbt7p09q9h27s4z6c0s&raw=1",
  "social-media/Giannis": "https://www.dropbox.com/scl/fi/iu6mr6td44vv0qlnjp2tc/Giannis.mp4?rlkey=nps0w5qbt7p09q9h27s4z6c0s&raw=1",
  "real-estate-video-editing/Real Estate Reel": "https://www.dropbox.com/scl/fi/ddlesltfvtaupfkq7xlz5/17624-NW-63rd-Ct.mp4?rlkey=n86p0c84a9d5q8ze4y7f3bx13&raw=1",
};

// Landscape property films complement the portrait reel collection.
export const propertyFilms = [
  { title: "1311 Alhambra Cir, Coral Gables", category: "REAL ESTATE FILM", image: "1311-alhambra", portrait: false, video: "https://www.dropbox.com/scl/fi/ww335303ehjh4ej5zqh1l/Full-Frame-1311-Alhambra-Cir-Coral-Gables-2.mp4?rlkey=6r5jpuq1ujo6jle0ucs09hhsv&raw=1" },
  { title: "Gig", category: "REAL ESTATE FILM", image: "gig-property", portrait: false, video: "https://www.dropbox.com/scl/fi/dctixk91npfhnum0fr5or/Gig.mp4?rlkey=hwwqwp8gyww00k8qc7y8l8fpk&raw=1" },
  { title: "Community Film", category: "REAL ESTATE FILM", image: "community-film", portrait: false, video: "https://www.dropbox.com/scl/fi/bqgt5fjxdwwtabonao9n4/Horizontal-community.mp4?rlkey=unu06x831o89zs2wgnjwegexb&raw=1" },
  { title: "Davy Roofing Transformation", category: "PROPERTY TRANSFORMATION", image: "davy-roofing", portrait: false, video: "https://www.dropbox.com/scl/fi/h2xuqhdlrdxnybna5afvo/Davy-Roofing-Transformation.mp4?rlkey=o83p9aaxndezvm13eba4te6vi&raw=1" },
  { title: "298 Sawdaski MLS", category: "REAL ESTATE FILM", image: "298-sawdaski", portrait: false, video: "https://www.dropbox.com/scl/fi/76viuq2jz1in8jmkooypo/298-Sawdaski-MLS.mp4?rlkey=pg27x8ua3hj0fa9vpawqdamhj&raw=1" },
] as const;
