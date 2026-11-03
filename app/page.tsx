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
          <section className="hero" aria-labelledby="hero-title">
            <HeroVideo src={site.showreel} />
            <div className="hero-shade" />
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow">
                <span /> REAL ESTATE VIDEO EDITING &amp; BEYOND
              </span>
              <h1 id="hero-title">
                Visuals that
                <br />
                move <em>people.</em>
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
          <section className="studio-manifesto section" data-reveal><span className="eyebrow">WHY EDIFX</span><h2>More than an edit.<br /><span>A feeling that stays.</span></h2><p>Your footage has a story. We find the rhythm, the detail and the emotion that bring it to life.</p><a className="text-link" href="/portfolio">Discover our work ↗</a></section>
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
            <div className="services-grid">
              <a className="service-main" href="/portfolio#real-estate-video-editing" data-reveal>
                <Image
                  src="/images/property.jpg"
                  alt="Architectural exterior of a modern white villa and pool"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="service-main-overlay" />
                <span className="service-tag">
                  <Icon name="building" /> OUR SPECIALTY
                </span>
                <div className="service-main-copy">
                  <span className="eyebrow">SPACES THAT SPEAK.</span>
                  <h3>
                    Real Estate
                    <br />
                    Video Editing
                  </h3>
                  <p>
                    Turn spaces into stories. Cinematic property films that make
                    a lasting first impression.
                  </p>
                  <span className="text-link">
                    Explore the collection <Icon name="arrow" />
                  </span>
                </div>
              </a>
              <div className="service-list">
                {services.map((service, i) => (
                  <a
                    href={`/portfolio#${service.slug}`}
                    className="service-card"
                    key={service.title}
                    data-reveal
                    data-delay={i * 70}
                  >
                    <span className="service-icon">
                      <Icon name={service.icon} />
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <Icon name="arrow" className="service-arrow" />
                  </a>
                ))}
              </div>
            </div>
            <div className="service-footnote">
              <Icon name="film" />
              <p>
                Big stories. Small screens.{" "}
                <span>
                  We also create social media reels that stop the scroll.
                </span>
              </p>
            </div>
          </section>
          <section className="section work-section" id="work">
            <Reels />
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
