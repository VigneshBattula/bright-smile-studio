import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Decor } from "./Decor";
import { useReveal } from "./SiteChrome";
import {
  ShieldIcon, ImplantIcon, SmileIcon, SparkleIcon, BracesIcon, RootIcon,
  ScanIcon, ClockIcon, StarIcon,
} from "./Icons";
import drDeepthi from "@/assets/dr-deepthi.jpg";
import clinicInterior from "@/assets/clinic-interior.jpg";
import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";

const heroServices = [
  { icon: <ShieldIcon />, title: "Gum Disease", desc: "Periodontal specialist care." },
  { icon: <ImplantIcon />, title: "Dental Implants", desc: "Permanent, natural-looking teeth." },
  { icon: <SmileIcon />, title: "Smile Design", desc: "Custom cosmetic makeovers." },
  { icon: <SparkleIcon />, title: "Whitening", desc: "Up to 8 shades brighter." },
  { icon: <BracesIcon />, title: "Braces & Aligners", desc: "Clear & traditional options." },
  { icon: <RootIcon />, title: "Root Canal", desc: "Single-sitting, painless." },
];

const why = [
  { icon: <ShieldIcon />, title: "Pain-Free Tech", desc: "Computer anaesthesia and laser dentistry." },
  { icon: <ScanIcon />, title: "Sterile to the Core", desc: "Class-B autoclaves, disposable instruments." },
  { icon: <SparkleIcon />, title: "3D Digital Scanning", desc: "Precision intraoral scans in seconds." },
  { icon: <ClockIcon />, title: "15-Min Emergency", desc: "Walk-in or call — fastest in the area." },
];

const testimonials = [
  { quote: "Dr. Deepthi transformed my smile and my confidence. The whole experience was calm, painless and genuinely caring.", name: "Anjali R.", treatment: "Smile Design + Veneers" },
  { quote: "I've been terrified of dentists my whole life. La Dent is the first place I've actually looked forward to visiting.", name: "Karthik V.", treatment: "Root Canal" },
  { quote: "World-class clinic in Hyderabad. The implants look and feel exactly like my natural teeth. Worth every rupee.", name: "Priya S.", treatment: "Dental Implants" },
];

export function HomePage() {
  useReveal();
  const [tIndex, setTIndex] = useState(0);
  const [stats, setStats] = useState([0, 0, 0, 0]);
  const statsRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach(el => {
        const sp = parseFloat(el.dataset.parallax || "0");
        el.style.transform = `translate3d(0, ${y * sp}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!statsRef.current) return;
    const targets = [5000, 20, 15, 98];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !triggered.current) {
          triggered.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / 1800, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setStats(targets.map(t => Math.round(t * eased)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTIndex(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <main>
      {/* HERO with sky-blue background */}
      <section className="hero hero--sky">
        <Decor variant="blue" />
        <svg className="hero-bg-tooth" data-parallax="0.2" viewBox="0 0 200 200" fill="none" stroke="#bfdbfe" strokeWidth="1.5">
          <path d="M100 20c-30 0-50 18-50 50 0 18 5 28 5 46s-2 45 10 72c6 13 20 12 24 0 4-12 4-32 11-32s7 20 11 32c4 12 18 13 24 0 12-27 10-54 10-72s5-28 5-46c0-32-20-50-50-50z" />
        </svg>
        <div className="container hero-content" data-parallax="0.05">
          <span className="hero-eyebrow" data-reveal>Hyderabad's Trusted Dental Clinic</span>
          <h1 data-reveal>A Healthier <em>Smile</em> Starts Here.</h1>
          <p className="hero-sub" data-reveal>Premium, painless dentistry led by Dr. Deepthi — a periodontology specialist with over 20 years of experience and 5,000+ confident smiles.</p>
          <div className="hero-ctas" data-reveal>
            <Link to="/contact" hash="appointment" className="btn btn-primary">Book Appointment</Link>
            <Link to="/services" className="btn btn-ghost">View Services</Link>
          </div>
        </div>
        <div className="hero-stats" data-parallax="-0.08">
          <div className="stat-pill" data-reveal><div className="num">5,000+</div><div className="lbl">Happy Patients</div></div>
          <div className="stat-pill" data-reveal><div className="num">20+</div><div className="lbl">Years Experience</div></div>
          <div className="stat-pill" data-reveal><div className="num">4.9 ★</div><div className="lbl">Patient Rating</div></div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div className="marquee-item" key={k}>
              {["20+ Years Experience","5,000+ Happy Patients","Painless Dentistry","Digital X-Ray","Laser Gum Treatment","EMI Available","Emergency Care","Hyderabad's Trusted Clinic"].map((t, i) => <span key={i}>{t}</span>)}
            </div>
          ))}
        </div>
      </section>

      {/* INTRO ABOUT */}
      <section className="section section-off about" style={{ position: "relative", overflow: "hidden" }}>
        <Decor />
        <div className="container about-grid">
          <div className="about-photo" data-reveal>
            <img src={drDeepthi} alt="Dr. Deepthi, MDS Periodontology" loading="lazy" width={800} height={1000} />
            <span className="about-badge">MDS — Periodontology</span>
          </div>
          <div data-reveal>
            <span className="label" style={{ color: "var(--blue-primary)" }}>Meet your dentist</span>
            <h2 style={{ marginTop: 12 }}>Meet Dr. Deepthi</h2>
            <p>A periodontology specialist trained in advanced gum surgery, implantology and aesthetic dentistry. For two decades, Dr. Deepthi has built her practice on three principles: precision, compassion and absolute hygiene.</p>
            <p>Her clinic blends international standards with the warmth of a neighbourhood practice — every patient leaves informed, comfortable and smiling.</p>
            <Link to="/about" className="btn btn-ghost" style={{ marginTop: 16 }}>Read her full story →</Link>
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="teal" />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="label">Our Services</span>
            <h2>Comprehensive care, beautifully delivered.</h2>
            <p>From routine check-ups to full-mouth rehabilitation — every treatment is planned around you.</p>
          </div>
          <div className="svc-grid">
            {heroServices.map((s, i) => (
              <article className="svc-card svc-card--fancy" data-reveal key={i}>
                <div className="svc-card-glow" />
                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="svc-icon">{s.icon}</div>
                <h3 className="svc-title">{s.title}</h3>
                <p className="svc-desc">{s.desc}</p>
                <Link to="/services" className="svc-link">Learn more →</Link>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link to="/services" className="btn btn-primary">View all services</Link>
          </div>
        </div>
      </section>

      {/* WHY with image cards */}
      <section className="why-v2" style={{ position: "relative", overflow: "hidden" }}>
        <Decor />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="label">Why La Dent</span>
            <h2>Dentistry, redefined for the modern patient.</h2>
          </div>
          <div className="why-grid">
            <div className="why-feature" data-reveal>
              <img src={clinicInterior} alt="La Dent clinic interior" loading="lazy" width={1024} height={768} />
              <span className="rotating-ring" />
              <div className="why-feature-text">
                <span className="label" style={{ color: "var(--white)" }}>Inside the clinic</span>
                <h3>A space designed to calm.</h3>
                <p>Every detail — from the lighting to the air filtration — engineered for comfort and trust.</p>
              </div>
            </div>
            <div className="why-cards">
              {why.map((w, i) => (
                <article className="why-card" data-reveal key={i}>
                  <span className="why-card-orb" />
                  <div className="why-icon">{w.icon}</div>
                  <h4>{w.title}</h4>
                  <p>{w.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="section section-off" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="blue" />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="label">Smile Gallery</span>
            <h2>Real patients. Real transformations.</h2>
          </div>
          <div className="gallery-teaser" data-reveal>
            <div className="ba-img-wrap">
              <img src={before1} alt="Before treatment" loading="lazy" width={800} height={600} />
              <span className="ba-tag ba-tag--before">Before</span>
            </div>
            <div className="ba-img-wrap">
              <img src={after1} alt="After treatment" loading="lazy" width={800} height={600} />
              <span className="ba-tag ba-tag--after">After</span>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link to="/gallery" className="btn btn-primary">See the full gallery</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials" style={{ position: "relative" }}>
        <Decor variant="teal" />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="label">Patient Stories</span>
            <h2>Loved by 5,000+ smiles.</h2>
          </div>
          <div className="t-stage">
            {testimonials.map((t, i) => {
              const cls = i === tIndex ? "" : i === (tIndex - 1 + testimonials.length) % testimonials.length ? "prev" : i === (tIndex + 1) % testimonials.length ? "next" : "prev";
              return (
                <article className={`t-card ${cls}`} key={i} style={{ zIndex: i === tIndex ? 2 : 1 }}>
                  <p className="t-quote">"{t.quote}"</p>
                  <div className="t-meta">
                    <div>
                      <div className="t-name">{t.name}</div>
                      <div className="t-treat">{t.treatment}</div>
                    </div>
                    <div className="t-stars">{Array.from({ length: 5 }).map((_, k) => <StarIcon key={k} width={18} height={18} />)}</div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="t-controls">
            <button onClick={() => setTIndex(i => (i - 1 + testimonials.length) % testimonials.length)} aria-label="Previous">←</button>
            <button onClick={() => setTIndex(i => (i + 1) % testimonials.length)} aria-label="Next">→</button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats" ref={statsRef}>
        <div className="container stats-grid">
          <div><div className="num">{stats[0].toLocaleString()}+</div><div className="lbl">Patients</div></div>
          <div><div className="num">{stats[1]}+</div><div className="lbl">Years</div></div>
          <div><div className="num">{stats[2]}+</div><div className="lbl">Specialties</div></div>
          <div><div className="num">{stats[3]}%</div><div className="lbl">Satisfaction</div></div>
        </div>
      </section>
    </main>
  );
}
