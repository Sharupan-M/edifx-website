"use client";
import { useState, useRef, useEffect } from "react";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icon";
import { navigation } from "@/lib/content";
export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState("light");
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const sections = [...document.querySelectorAll<HTMLElement>("main #services, main .contact, main .scroll-portfolio, main .home-journal")];
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setCompact(window.scrollY > 70);
        const sampleY = (header.current?.getBoundingClientRect().height || 70) / 2;
        const section = sections.find(el => {
          const rect = el.getBoundingClientRect();
          return rect.top <= sampleY && rect.bottom > sampleY;
        });
        setTheme(section ? (section.matches("#services, .contact") ? "dark" : "soft") : "light");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const resize = new ResizeObserver(update);
    if (document.querySelector("main")) resize.observe(document.querySelector("main")!);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header ref={header} data-theme={theme} className={`header${compact ? " header-compact" : ""}`}>
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([name, id]) => (
          <a key={id} href={id === "work" ? "/portfolio" : id === "blog" ? "/blog" : `/#${id}`}>
            {name}
          </a>
        ))}
      </nav>
      <a className="button primary nav-cta" href="/#contact">
        Start a Project <Icon name="arrow" />
      </a>
      <button
        ref={button}
        className="menu-toggle icon-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        id="mobile-menu"
        className={`mobile-nav ${open ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        {navigation.map(([name, id]) => (
          <a key={id} href={id === "work" ? "/portfolio" : id === "blog" ? "/blog" : `/#${id}`} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
        <a href="/#contact" onClick={() => setOpen(false)}>
          Start a Project
        </a>
      </nav>
    </header>
  );
}
