import { Highlights } from "@/components/sections/highlights";
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Logo } from "@/components/brand/logo";
import { Effects } from "@/components/motion/effects";
import { PortfolioVideo } from "@/components/ui/portfolio-video";
import { expertise, projectVideos } from "@/lib/expertise";
import { reels } from "@/lib/content";
export const metadata: Metadata = { title: "Portfolio | EDIFX", description: "Real estate films first. Explore EDIFX property editing, brand videos, creator stories, event films and short-form content." };
const reasons = [
  ["Storytelling through space", "We connect exteriors, interiors and details into a natural journey that helps viewers imagine life in the property."],
  ["Cinematic color", "Considered grading and balanced exposure create an inviting atmosphere while respecting the home’s real appearance."],
  ["Smooth, purposeful transitions", "Cuts follow camera movement and music, keeping the walkthrough fluid and the architecture in focus."],
  ["Attention to every detail", "From window views to material textures, we give the distinctive features room to be noticed."],
  ["Built for your marketing", "Clear openings, intentional pacing and platform-ready edits put the property’s strongest selling points first."],
];
const labels: Record<string, string> = { "product-videos": "Commercial & brand videos", "talking-head-video-editing": "Corporate, interviews & promotional videos", "youtube-video-editing": "YouTube & creator stories", "event-video-editing": "Event videos", "ai-video-creation": "AI & creative explorations" };
export default function Portfolio() {
  return <><a href="#main" className="skip-link">Skip to content</a><Effects /><div className="page-shell portfolio-page"><Header /><main id="main">
    <section className="section portfolio-intro"><span className="eyebrow">EDIFX / THE PORTFOLIO</span><h1>SPACES. STORIES.<br /><span>LASTING IMPRESSIONS.</span></h1><p>Real estate is our focus. Every frame is an invitation to explore.</p>
      <nav className="portfolio-categories" aria-label="Portfolio categories"><a href="#real-estate-video-editing">Real estate</a>{expertise.slice(1).map(s => <a href={`#${s.slug}`} key={s.slug}>{labels[s.slug]}</a>)}<a href="#social-media">Social reels</a></nav>
    </section>
    <section className="section" id="real-estate-video-editing"><div className="section-heading" data-reveal><div><span className="eyebrow">01 / FEATURED REAL ESTATE</span><h2>MAKE EVERY SPACE<br /><span>FEEL LIKE HOME.</span></h2></div><p>{expertise[0].intro}</p></div><Highlights films={reels.map(r => ({ title: r.title, category: r.category, image: r.image, src: projectVideos[`real-estate-video-editing/${r.title}`] || r.video }))} /></section>
    <section className="section"><div className="section-heading" data-reveal><div><span className="eyebrow">02 / WHY CHOOSE EDIFX</span><h2>PROPERTY FIRST.<br /><span>PURPOSE IN EVERY CUT.</span></h2></div><p>{expertise[0].story}</p></div><div className="portfolio-reasons">{reasons.map(([title, copy]) => <article className="process-card" data-reveal key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="section portfolio-other"><span className="eyebrow">03 / BEYOND REAL ESTATE</span><h2>MORE STORIES.<br /><span>THE SAME INTENTION.</span></h2><p className="concept-note">Unfilled collections show illustrative concepts. Approved project films will appear here when added.</p>
      {expertise.slice(1).map(s => <section className="portfolio-category" data-reveal id={s.slug} key={s.slug}><h3>{labels[s.slug]}</h3><p>{s.intro}</p><div className="portfolio-grid">{s.projects.map(([title, category, image]) => <PortfolioVideo key={title} title={title} category={category} image={image} src={projectVideos[`${s.slug}/${title}`]} />)}</div></section>)}
      <section className="portfolio-category" data-reveal id="social-media"><h3>Social media reels & short-form content</h3><p>Strong openings, clear messages and edits made for the small screen.</p><div className="portfolio-grid"><PortfolioVideo title="The Short Edit" category="Social campaign concept" image="creator" src={projectVideos["social-media/The Short Edit"]} /></div></section>
    </section>
    <section className="contact section expertise-contact"><span className="eyebrow">LET’S CREATE SOMETHING</span><h2>YOUR NEXT STORY.<br /><span>LET’S MAKE IT HAPPEN.</span></h2><a className="button primary" href="/#contact">Start a Project ↗</a></section>
  </main><footer><div className="footer-top"><Logo /><a href="/#services">All expertise</a><a href="/#contact">Start a Project</a></div><div className="footer-bottom">© {new Date().getFullYear()} EDIFX Visual Production.</div></footer></div></>;
}
