import { FooterContact } from "@/components/layout/footer-contact";
import { pageMetadata, businessSchema, serviceFaqs } from "@/lib/seo";
import { Award, UsersRound, Zap, CalendarCheck, Layers } from "lucide-react";
import { HeroBrandReveal } from "@/components/sections/hero-brand-reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollPortfolio } from "@/components/sections/scroll-portfolio";
import { posts } from "@/lib/blog";
import Image from "@/components/ui/scroll-image";
import { Header } from "@/components/layout/header";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icon";
import { HeroVideo } from "@/components/sections/hero-video";
import { Reels } from "@/components/sections/reels";
import { Effects } from "@/components/motion/effects";
import { ProcessSteps } from "@/components/sections/process-steps";
import { services, plans } from "@/lib/content";
import { site } from "@/lib/site-config";
export const metadata = pageMetadata("/", site.title, site.description);
export default function Home() {
  const jsonLd = businessSchema();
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
                Cinematic real estate and event video editing,
                <br className="desktop-break" /> for brands and content creators.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#contact">
                  Start a Project <Icon name="arrow" />
                </a>

              </div>
            </div>
            <HeroBrandReveal />
            <section id="why-edifx" className="hero-why" aria-labelledby="hero-why-title">
              <span className="eyebrow">Why EDIFX</span>
              <h2 id="hero-why-title">We don’t just edit.<br /><span>We make it unforgettable.</span></h2>
              <p>Every frame has a purpose. Every cut tells a story. Every detail makes a difference.<br className="why-desktop-break" /> From raw footage to refined visuals, we turn your vision into an experience worth watching.</p>
              <ul className="why-highlights" aria-label="Why choose EDIFX">
                {[
                  { icon: Award, title: "3+ Years", detail: "of Experience" },
                  { icon: UsersRound, title: "10+", detail: "Repeat Clients" },
                  { icon: Zap, title: "AI-Powered", detail: "Editing Workflow" },
                  { icon: CalendarCheck, title: "On-Time", detail: "Delivery, Always" },
                  { icon: Layers, title: "End-to-End", detail: "Editing & Post-Production" },
                ].map(({ icon: HighlightIcon, title, detail }) => (
                  <li key={title}><HighlightIcon aria-hidden="true" strokeWidth={1.8} /><div><strong>{title}</strong><span>{detail}</span></div></li>
                ))}
              </ul>
              <div className="studio-links"><a className="button primary" href="/portfolio">Explore our work ↗</a><a className="text-link" href="#services">Our services ↓</a></div>
            </section>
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
          <section className="section" id="services">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">OUR EXPERTISE</span>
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
            <div className="editorial-services">{[{title:"Real Estate Video Editing",slug:"real-estate-video-editing",description:"Make every space feel like a possibility. Cinematic pacing, natural color and a story that brings the property to life."}, ...services].map((service,i) => <a className="editorial-service" href={`/portfolio#${service.slug}`} key={service.slug}><span className="service-hover-scene" aria-hidden="true"><Image src={`/images/${["property", "studio", "event", "abstract"][i]}.webp`} alt="" fill sizes="100vw" /><span className="service-image-shade" /><span className="service-black-curtain" /></span><span className="service-number">{i+1}</span><p>{service.description}</p><h3>{service.title}</h3><span className="editorial-service-arrow" aria-hidden="true">↗</span></a>)}</div>
            <div className="service-outro"><p data-ink>From a single frame to the final film. We help your audience see it, feel it, and remember it.</p><a className="button secondary" href="/#contact">Start your story ↗</a></div>
          </section>
          <section className="section" id="process">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">THE PROCESS</span>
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
              <div className="process-toolkit" aria-label="Our editing software">
                <span className="eyebrow">OUR EDITING TOOLKIT</span>
                <ul className="software-list">
                  {[
                    { name: "Premiere Pro", image: "premiere-pro.svg" },
                    { name: "After Effects", image: "after-effects.svg" },
                    { name: "Final Cut Pro", image: "final-cut-pro.webp" },
                  ].map((app) => (
                    <li key={app.name}>
                      <div className="software-icon"><Image src={`/images/software/${app.image}`} alt="" width={64} height={64} /></div>
                      <span>{app.name}</span>
                    </li>
                  ))}
                </ul>
                <label className="software-pause"><input type="checkbox" /> Pause animation</label>
              </div>
            </div>
            <ProcessSteps />
          </section>
          <section className="section pricing-section" id="pricing">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">THE INVESTMENT</span>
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
          <section className="section editing-faq" aria-labelledby="editing-faq-title">
            <span className="eyebrow">REMOTE EDITING. PERSONAL COLLABORATION.</span>
            <h2 id="editing-faq-title">Video editing for clients<br /><span>across borders.</span></h2>
            <p className="editing-faq-intro">Working with real estate professionals, event teams, brands and creators in the United States, Europe and Australia.</p>
            {serviceFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            <a className="text-link" href="/#contact">Discuss your video editing project ↗</a>
          </section>
          <section className="home-journal section"><div className="journal-heading"><h2>Behind<br /><span>the edit.</span></h2><div><p>Ideas, practical guides and a closer look at the craft of visual storytelling.</p><a className="button primary" href="/blog">Visit our blog ↗</a></div></div>{posts.slice(0,2).map(post => <article className="journal-row" key={post.slug}><div><span className="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><a className="button secondary" href={`/blog#${post.slug}`}>Read more ↗</a></div><a className="journal-image" href={`/blog#${post.slug}`}><Image src={`/images/${post.image}.webp`} alt={post.alt} fill sizes="(max-width:700px) 90vw, 50vw" /></a></article>)}</section>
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
                {site.email && (
                  <a className="button secondary" href={`mailto:${site.email}`}>
                    <Icon name="mail" /> Email Us <Icon name="arrow" />
                  </a>
                )}
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className="footer-top">
            <div>
              <Logo />
            </div>
            <a className="back-top" href="#home">
              BACK TO TOP ↑
            </a>
          </div>
          <FooterContact />
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} EDIFX Studios. All rights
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
