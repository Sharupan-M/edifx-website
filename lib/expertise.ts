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
      ["The Creative Day", "Lifestyle episode concept", "creator"],
      ["Behind the Setup", "Creator story concept", "studio"],
      ["Inside the Process", "Educational episode concept", "creator"],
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
      ["After the Lights", "Live event concept", "event"],
      ["The Gathering", "Brand event concept", "event"],
      ["Moments Together", "Celebration concept", "event"],
    ],
  },
  {
    slug: "ai-video-creation",
    title: "AI Video Creation",
    headline: "IMAGINE FURTHER. CREATE WITH INTENTION.",
    image: "abstract",
    alt: "Abstract flowing color and light used as creative concept imagery",
    intro:
      "Explore new visual possibilities with AI-assisted concept development and video creation, guided by a clear creative direction.",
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
      ["Beyond the Frame", "Visual world concept", "abstract"],
      ["Light / Form", "Abstract campaign concept", "abstract"],
    ],
  },
] as const;

// Add approved YouTube links, direct video URLs or /videos/... paths, keyed by "service-slug/Project Title".
export const projectVideos: Record<string, string> = {
  "ai-video-creation/Giannis": "https://www.dropbox.com/scl/fi/iu6mr6td44vv0qlnjp2tc/Giannis.mp4?rlkey=nps0w5qbt7p09q9h27s4z6c0s&raw=1",
  "social-media/Giannis": "https://www.dropbox.com/scl/fi/iu6mr6td44vv0qlnjp2tc/Giannis.mp4?rlkey=nps0w5qbt7p09q9h27s4z6c0s&raw=1",
  "real-estate-video-editing/Real Estate Reel": "https://www.dropbox.com/scl/fi/ddlesltfvtaupfkq7xlz5/17624-NW-63rd-Ct.mp4?rlkey=n86p0c84a9d5q8ze4y7f3bx13&raw=1",
};
