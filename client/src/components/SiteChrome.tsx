// Concrete & Canopy style reminder: use quiet editorial framing, visible marks, charcoal/limestone contrast, and calm conversion cues.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { assets, navItems, whatsappMessage, officeHours } from "@/data/site";
import { BookingAssistant } from "@/components/BookingAssistant";
import { usePageMotion } from "@/hooks/usePageMotion";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`brand-lockup group ${compact ? "brand-lockup--compact" : ""}`} aria-label="AJIYA Urban Rise home">
      <span className="brand-image-wrap"><img src={assets.mark} alt="AJIYA Urban Rise Ltd logo" className="brand-image" /></span>
      {!compact && <span className="brand-copy"><span>AJIYA</span><small>URBAN RISE</small></span>}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 34);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`site-header ${scrolled || location !== "/" ? "site-header--scrolled" : ""}`}>
      <div className="container flex h-[76px] items-center justify-between">
        <Brand />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="button button--dark button--small">
            Make an enquiry <ArrowUpRight size={15} strokeWidth={1.7} />
          </Link>
        </nav>
        <button className="mobile-menu-button lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div className={`mobile-menu lg:hidden ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="container flex flex-col gap-1 pb-6 pt-2">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link" style={{ transitionDelay: `${index * 30}ms` }}>
              <span>0{index + 1}</span>{item.label}<ArrowUpRight size={17} />
            </Link>
          ))}
          <Link href="/contact" className="button button--dark mt-4 justify-center">Talk to an expert <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-charcoal text-limestone">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.55fr_0.7fr_1.65fr]">
          <div>
            <Brand />
            <p className="mt-7 max-w-sm text-[0.94rem] leading-7 text-limestone/60">
              Creating opportunities, building lasting value, and leaving a legacy across Nigeria’s evolving urban landscape.
            </p>
            <Link href="/contact" className="footer-cta mt-7">Start a conversation <ArrowUpRight size={16} /></Link>
          </div>
          <div>
            <p className="eyebrow text-limestone/40">Explore</p>
            <div className="mt-5 flex flex-col gap-3">
              {navItems.slice(0, 4).map((item) => <Link key={item.href} href={item.href} className="footer-link">{item.label}</Link>)}
            </div>
          </div>
          <div>
            <p className="eyebrow text-limestone/40">Connect</p>
            <div className="mt-5 flex flex-col gap-3">
              <a className="footer-link" href="tel:+2349033734656">+234 903 373 4656</a>
              <a className="footer-link" href="mailto:hello@ajiyaurbanrise.com">hello@ajiyaurbanrise.com</a>
              <a className="footer-link" href={whatsappMessage()} target="_blank" rel="noreferrer">WhatsApp</a><a className="footer-link" href={assets.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <div className="footer-visit">
            <p className="eyebrow text-limestone/40">Visit</p>
            <div className="footer-visit-body">
              <address className="footer-address">Suite 1021, Third Floor<br />Los Angeles Mall<br />Ahmadu Bello Way<br />Mabushi, Abuja, Nigeria</address>
              <div className="footer-hours" role="group" aria-label="Office hours">
                <p className="footer-hours-label">Office hours</p>
                {officeHours.map((row) => <div key={row.days} className="footer-hours-row"><span>{row.days}</span><span>{row.hours}</span></div>)}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-limestone/10 pt-5 text-[0.7rem] uppercase tracking-[0.14em] text-limestone/35 sm:flex-row">
          <span>© {new Date().getFullYear()} AJIYA Urban Rise Ltd</span>
          <div className="flex gap-5"><Link href="/faq" className="hover:text-limestone transition-colors">FAQ</Link><Link href="/privacy" className="hover:text-limestone transition-colors">Privacy</Link><Link href="/terms" className="hover:text-limestone transition-colors">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children, context }: { children: React.ReactNode; context?: string }) {
  const [location] = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  usePageMotion(mainRef, progressRef, [location]);
  return <><a className="skip-link" href="#main">Skip to content</a><div className="scroll-progress" ref={progressRef} aria-hidden="true" /><Header /><main id="main" tabIndex={-1} ref={mainRef}>{children}</main><BookingAssistant context={context} /><Footer /></>;
}
