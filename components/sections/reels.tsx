import { TextReveal } from "@/components/motion/text-reveal";
import { ReelRing } from "./reel-ring";
import { reels } from "@/lib/content";
import { projectVideos } from "@/lib/expertise";
import { Icon } from "@/components/ui/icon";
export function Reels() {
  return <><div className="section-heading"><div><span className="eyebrow">02 / REAL ESTATE REELS</span><h2><TextReveal text={"EVERY SPACE.\nA STORY WORTH TELLING."} /></h2></div><p>More than a property.<br />A feeling worth coming home to.</p></div>
  <ReelRing films={reels.map(r => ({ title:r.title, category:r.category, image:r.image, src:projectVideos[`real-estate-video-editing/${r.title}`] || r.video }))} />
  <a className="text-link" href="/portfolio#real-estate-video-editing">Explore all portfolios <Icon name="arrow" /></a><p className="concept-note">CONCEPT COLLECTION <span>— Illustrative imagery. Project films coming soon.</span></p></>;
}
