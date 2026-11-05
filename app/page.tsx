import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollPortfolio } from "@/components/sections/scroll-portfolio";
import { posts } from "@/lib/blog";
import { ClientMarquee } from "@/components/sections/client-marquee";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icon";
import { HeroVideo } from "@/components/sections/hero-video";
import { Reels } from "@/components/sections/reels";
import { Effects } from "@/components/motion/effects";
import { services, steps, plans } from "@/lib/content";
import { site } from "@/lib/site-config";
export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": site.url ? `${site.url}/#organization` : "#organization",
        name: site.name,
        ...(site.url ? { url: site.url } : {}),
        ...(site.email ? { email: site.email } : {}),
      },
      {
        "@type": "Service",
        name: "Real Estate Video Editing",
        serviceType: "Video editing",
        provider: {
          "@id": site.url ? `${site.url}/#organization` : "#organization",
        },
        description:
          "Cinematic video editing for real estate, brands and content creators.",
      },
    ],
  };
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Effects />
      <div id="home" className="page-shell">
        <Header />
        <main id="main">
          <div className="hero-scroll"><section className="hero" aria-labelledby="hero-title">
            <HeroVideo src={site.showreel} />
            <div className="hero-shade" />
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow">
                <span /> REAL ESTATE VIDEO EDITING &amp; BEYOND
              </span>
              <h1 id="hero-title"><TextReveal text={"Visuals that\nmove people."} />
              </h1>
              <p>
                Cinematic video editing for real estate,
                <br className="desktop-break" /> brands and content creators.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#contact">
                  Start a Project <Icon name="arrow" />
                </a>

              </div>
            </div>
            <div className="hero-outline" aria-hidden="true">EDIFX</div>
            <div className="hero-bottom">
              <span>THE ART OF EVERY FRAME.</span>
              <span className="hero-bottom-center">
                SCROLL TO EXPLORE <span>↓</span>
              </span>
              <span>EDITED WITH INTENTION.</span>
            </div>
            <span className="hero-corner" aria-hidden="true">
              01 — EDIFX
            </span>
          </section>
          </div>
          <section className="studio-manifesto section"><span className="eyebrow">Why EDIFX</span><div><h2><TextReveal text="Your footage has a story. Let’s find what moves people. Thoughtful editing, a clear vision and a creative partner by your side." /></h2><a className="text-link" href="/portfolio">Discover our work ↗</a></div></section>
          <section className="story-collage" aria-label="The art of editing"><h2><TextReveal text={"This is more than\nvideo editing."} /></h2><div className="story-photos">{["interior", "creator", "event", "product"].map((image,i) => <div className={`story-photo story-photo-${i}`} data-parallax={i % 2 ? "-0.1" : "0.12"} key={image}><Image src={`/images/${image}.jpg`} alt={["Light-filled architectural interior", "Creator at work", "A live event", "Product detail"][i]} fill sizes="(max-width:700px) 40vw, 24vw" /></div>)}</div><p><TextReveal text="It’s about atmosphere. Connection. A different perspective. We turn the moments you capture into stories worth watching." /></p></section>
          <section className="section work-section" id="work">
            <Reels />
          </section>
          <ScrollPortfolio />
          <section className="audience" aria-label="Who we work with">
            <span>
              MADE FOR PEOPLE{" "}
              <br />
              WITH A VISION.
            </span>
            <div>
              <Icon name="building" />
              Real estate professionals
            </div>
            <div>
              <Icon name="product" />
              Forward-thinking brands
            </div>
            <div>
              <Icon name="camera" />
              Content creators
            </div>
          </section>
          <ClientMarquee />
          <section className="section" id="services">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">01 / OUR EXPERTISE</span>
                <h2>
                  YOUR VISION.
                  <br />
                  OUR <span>CRAFT.</span>
                </h2>
              </div>
              <p>
                Thoughtful edits. Powerful stories.
                <br />
                Visuals that do more than look good.
              </p>
            </div>
            <div className="editorial-services">{[{title:"Real Estate",slug:"real-estate-video-editing",description:"Make every space feel like a possibility. Cinematic pacing, natural color and a story that brings the property to life."}, ...services].map((service,i) => <a className="editorial-service" href={`/portfolio#${service.slug}`} key={service.slug}><span className="service-number">{i+1}</span><p>{service.description}</p><h3>{service.title.replace(" Video Editing", "").replace(" Videos", "").replace(" Creation", "")}</h3><span className="editorial-service-arrow" aria-hidden="true">↗</span></a>)}</div>
            <div className="service-outro"><p data-ink>From a single frame to the final film. We help your audience see it, feel it, and remember it.</p><a className="button secondary" href="/#contact">Start your story ↗</a></div>
          </section>
          <section className="section" id="process">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">03 / THE PROCESS</span>
                <h2>
                  GREAT WORK.
                  <br />
                  SIMPLE <span>PROCESS.</span>
                </h2>
              </div>
              <p>
                From the first upload to the final frame.
                <br />
                Clear, collaborative, considered.
              </p>
            </div>
            <div className="process-grid">
              {steps.map((step, i) => (
                <article
                  className="process-card"
                  key={step.title}
                  data-reveal
                  data-delay={i * 70}
                >
                  <div className="process-top">
                    <Icon name={step.icon} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="section pricing-section" id="pricing">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">04 / THE INVESTMENT</span>
                <h2>
                  THE RIGHT EDIT.
                  <br />
                  THE RIGHT <span>FIT.</span>
                </h2>
              </div>
              <p>
                One standout video or an ongoing partnership.
                <br />
                Find your starting point.
              </p>
            </div>
            <div className="pricing-grid">
              {plans.map((plan, i) => (
                <article
                  className={`price-card ${plan.name === "Content Partner" ? "featured" : ""}`}
                  key={plan.name}
                  data-reveal
                  data-delay={i * 70}
                >
                  {plan.name === "Content Partner" && (
                    <span className="featured-tag">BUILT FOR MOMENTUM</span>
                  )}
                  <h3>{plan.name}</h3>
                  <p className="plan-description">{plan.description}</p>
                  <div className="price">
                    <strong>{plan.price}</strong>
                    <span className="price-unit">{plan.unit}</span>
                  </div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Icon name="check" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {plan.note && <p className="plan-note">{plan.note}</p>}
                  {plan.rates.length > 0 && <dl className="plan-rates">{plan.rates.map(rate => <div key={rate.label}><dt>{rate.label}</dt><dd>{rate.value}</dd></div>)}</dl>}
                  <a
                    className={`button ${plan.name === "Content Partner" ? "primary" : "secondary"}`}
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi EDIFX! I’m interested in the ${plan.name} package${plan.unit ? ` (${plan.price}${plan.unit})` : ""}. Could you share more details and let me know how to get started?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {plan.button}
                    <Icon name="arrow" />
                  </a>
                </article>
              ))}
            </div>
            <p className="pricing-note">
              Prices in USD. Final scope and deliverables are agreed
              before your project begins.
            </p>
          </section>
          <section className="home-journal section"><div className="journal-heading"><h2>Behind<br /><span>the edit.</span></h2><div><p>Ideas, practical guides and a closer look at the craft of visual storytelling.</p><a className="button primary" href="/blog">Visit our blog ↗</a></div></div>{posts.slice(0,2).map(post => <article className="journal-row" key={post.slug}><div><span className="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><a className="button secondary" href={`/blog/${post.slug}`}>Read more ↗</a></div><a className="journal-image" href={`/blog/${post.slug}`}><Image src={`/images/${post.image}.jpg`} alt={post.alt} fill sizes="(max-width:700px) 90vw, 50vw" /></a></article>)}</section>
          <section
            className="contact section"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="contact-copy" data-reveal>
              <span className="eyebrow">05 / LET’S CREATE SOMETHING</span>
              <h2 id="contact-title">
                HAVE A PROJECT
                <br />
                IN MIND?
                <br />
                <span>Let’s talk.</span>
              </h2>
              <p>
                Good stories start with a conversation.
                <br />
                Tell us what you’re working on.
              </p>
              <div className="contact-actions">
                {site.whatsapp ? (
                  <a
                    className="button primary"
                    href={`https://wa.me/${site.whatsapp}`}
                  >
                    <Icon name="review" />
                    WhatsApp <Icon name="arrow" />
                  </a>
                ) : (
                  <button
                    className="button primary"
                    disabled
                    aria-describedby="contact-note"
                  >
                    <Icon name="review" /> WhatsApp
                  </button>
                )}
                {site.email ? (
                  <a className="button secondary" href={`mailto:${site.email}`}>
                    <Icon name="mail" />
                    Email Us <Icon name="arrow" />
                  </a>
                ) : (
                  <button
                    className="button secondary"
                    disabled
                    aria-describedby="contact-note"
                  >
                    <Icon name="mail" />
                    Email Us
                  </button>
                )}
              </div>
              {(!site.email || !site.whatsapp) && (
                <p id="contact-note" className="contact-note">
                  Contact details will be available soon.
                </p>
              )}
            </div>
          </section>
        </main>
        <footer>
          <div className="footer-top">
            <div>
              <Logo />
              <p>EDIT + FX. Visuals transformed.</p>
            </div>
            <a className="back-top" href="#home">
              BACK TO TOP ↑
            </a>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} EDIFX Visual Production. All rights
              reserved.
            </span>
            <span>EVERY FRAME. WITH INTENTION.</span>
          </div>
        </footer>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
