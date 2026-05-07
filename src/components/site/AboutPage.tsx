import { Link } from "@tanstack/react-router";
import { Decor } from "./Decor";
import { useReveal } from "./SiteChrome";
import drDeepthi from "@/assets/dr-deepthi.jpg";

export function AboutPage() {
  useReveal();
  return (
    <main className="page">
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="blue" />
        <div className="container">
          <span className="label" style={{ color: "var(--blue-primary)" }}>About</span>
          <h1 className="page-title" data-reveal>Meet <em>Dr. Deepthi</em>.</h1>
          <p className="page-sub" data-reveal>Two decades of precision, compassion and uncompromising hygiene.</p>
        </div>
      </section>
      <section className="section section-off about" style={{ position: "relative", overflow: "hidden" }}>
        <Decor />
        <div className="container about-grid">
          <div className="about-photo" data-reveal>
            <img src={drDeepthi} alt="Dr. Deepthi" loading="lazy" width={800} height={1000} />
            <span className="about-badge">MDS — Periodontology</span>
          </div>
          <div data-reveal>
            <p>A periodontology specialist trained in advanced gum surgery, implantology and aesthetic dentistry. For two decades, Dr. Deepthi has built her practice on three principles: precision, compassion and absolute hygiene.</p>
            <p>Her clinic blends international standards with the warmth of a neighbourhood practice — every patient leaves informed, comfortable and smiling.</p>
            <div className="timeline">
              <div className="timeline-item"><div className="timeline-year">2004</div><div className="timeline-text">BDS — Osmania University, Hyderabad</div></div>
              <div className="timeline-item"><div className="timeline-year">2008</div><div className="timeline-text">MDS in Periodontology with gold medal</div></div>
              <div className="timeline-item"><div className="timeline-year">2012</div><div className="timeline-text">Implantology certification, ITI Switzerland</div></div>
              <div className="timeline-item"><div className="timeline-year">2018</div><div className="timeline-text">Founded La Dent — a premium dental destination</div></div>
              <div className="timeline-item"><div className="timeline-year">Today</div><div className="timeline-text">5,000+ patients and counting</div></div>
            </div>
            <div className="about-stats">
              <div className="about-stat"><strong>20+</strong>Years</div>
              <div className="about-stat"><strong>5,000+</strong>Smiles</div>
            </div>
            <div style={{ marginTop: 32 }}>
              <Link to="/contact" hash="appointment" className="btn btn-primary">Book a consultation</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
