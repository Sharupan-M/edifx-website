import { FooterContact } from "@/components/layout/footer-contact";
import { Header } from "@/components/layout/header";
import { Logo } from "@/components/brand/logo";
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <><a href="#main" className="skip-link">Skip to content</a><div className="page-shell blog-page"><Header /><main id="main">{children}</main><footer><div className="footer-top"><Logo /><a href="/portfolio">Explore our work</a><a href="/#contact">Start a Project</a></div><FooterContact />
          <div className="footer-bottom">© {new Date().getFullYear()} EDIFX Studios.</div></footer></div></>;
}
