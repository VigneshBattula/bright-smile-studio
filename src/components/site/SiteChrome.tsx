import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-inner">
          <Link to="/" className="logo">La Dent <span>✦</span> Deepthi's</Link>
          <div className="nav-links">
            {links.slice(1).map(l => (
              <Link key={l.to} to={l.to} activeProps={{ className: "active" }}>{l.label}</Link>
            ))}
          </div>
          <Link to="/contact" hash="appointment" className="btn btn-primary nav-cta">Book Appointment</Link>
          <button className="nav-burger" onClick={() => setMenuOpen(true)} aria-label="Menu"><span /></button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
        {links.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        <Link to="/contact" hash="appointment" className="btn btn-primary">Book Appointment</Link>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="logo">La Dent <span style={{ color: "var(--teal)" }}>✦</span> Deepthi's</div>
            <p className="foot-tag">Premium dental care in the heart of Hyderabad. Crafted with precision, delivered with warmth.</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg></a>
              <a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9V15h-2.5v-3h2.5V9.6c0-2.5 1.5-3.8 3.7-3.8 1.1 0 2.2.2 2.2.2v2.4H15c-1.2 0-1.6.7-1.6 1.5V12h2.7l-.4 3h-2.3v6.9A10 10 0 0 0 22 12z"/></svg></a>
              <a href="https://wa.me/919999999999" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.3-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.2.2-.4.1-.2 0-.3 0-.4l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3 4.8 4.2.7.3 1.2.4 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.6.2-1.2.2-1.4-.1-.1-.3-.2-.5-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z"/></svg></a>
            </div>
          </div>
          <div><h5>Quick Links</h5><ul><li><Link to="/about">About</Link></li><li><Link to="/services">Services</Link></li><li><Link to="/gallery">Gallery</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
          <div><h5>Services</h5><ul><li><Link to="/services">Implants</Link></li><li><Link to="/services">Smile Design</Link></li><li><Link to="/services">Whitening</Link></li><li><Link to="/services">Emergency Care</Link></li></ul></div>
          <div><h5>Contact</h5><ul><li>Jubilee Hills, Hyderabad</li><li><a href="tel:+919999999999">+91 99999 99999</a></li><li><a href="mailto:hello@ladent.in">hello@ladent.in</a></li></ul></div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} La Dent — Deepthi's Dental Clinic.</span>
          <span>Crafted with care for Hyderabad.</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteFabs() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <a href="https://wa.me/919999999999" className={`fab-wa ${show ? "show" : ""}`} aria-label="WhatsApp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.3-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.2.2-.4.1-.2 0-.3 0-.4l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3 4.8 4.2.7.3 1.2.4 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.6.2-1.2.2-1.4-.1-.1-.3-.2-.5-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2z"/></svg>
      </a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fab-top ${show ? "show" : ""}`} aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
    </>
  );
}

// Reveal observer hook — applies to elements with [data-reveal]
export function useReveal() {
  useEffect(() => {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.transitionDelay = `${(i % 6) * 70}ms`;
          e.target.classList.add("is-visible");
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach(el => ro.observe(el));
    return () => ro.disconnect();
  }, []);
}
