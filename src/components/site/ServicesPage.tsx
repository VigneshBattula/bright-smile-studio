import { Link } from "@tanstack/react-router";
import { Decor } from "./Decor";
import { useReveal } from "./SiteChrome";
import {
  ShieldIcon, ImplantIcon, SmileIcon, SparkleIcon, BracesIcon, RootIcon,
  CrownIcon, VeneerIcon, KidIcon, WisdomIcon, RehabIcon, EmergencyIcon, ScanIcon,
} from "./Icons";

const services = [
  { icon: <ShieldIcon />, title: "Gum Disease Treatment", desc: "Specialist periodontal care to restore healthy gums and prevent tooth loss." },
  { icon: <ImplantIcon />, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements with surgical precision." },
  { icon: <SmileIcon />, title: "Cosmetic Smile Design", desc: "Custom smile makeovers tailored to your face and personality." },
  { icon: <SparkleIcon />, title: "Teeth Whitening", desc: "Safe, in-clinic whitening that brightens up to 8 shades in one visit." },
  { icon: <BracesIcon />, title: "Braces & Aligners", desc: "Traditional braces and clear aligners for every age and lifestyle." },
  { icon: <RootIcon />, title: "Root Canal Therapy", desc: "Painless, single-sitting root canals using rotary endodontics." },
  { icon: <CrownIcon />, title: "Crowns & Bridges", desc: "Durable ceramic crowns and bridges crafted in our digital lab." },
  { icon: <VeneerIcon />, title: "Porcelain Veneers", desc: "Ultra-thin shells that perfect tooth shape, colour and alignment." },
  { icon: <KidIcon />, title: "Pediatric Dentistry", desc: "Gentle, fun-first dental care designed especially for children." },
  { icon: <WisdomIcon />, title: "Wisdom Tooth Removal", desc: "Surgical extractions performed with comfort and minimal downtime." },
  { icon: <RehabIcon />, title: "Full Mouth Rehab", desc: "Comprehensive reconstruction of bite, function and appearance." },
  { icon: <EmergencyIcon />, title: "Emergency Care", desc: "Same-day appointments for pain, trauma and urgent dental needs." },
];

const tech = [
  { name: "Digital OPG", desc: "Full-mouth panoramic X-ray with 90% lower radiation." },
  { name: "Diode Laser", desc: "Bloodless gum surgery and faster healing." },
  { name: "Intraoral Camera", desc: "See exactly what we see — magnified and live." },
  { name: "Air Abrasion", desc: "Drill-free cavity treatment for kids and the anxious." },
  { name: "CBCT Scanner", desc: "3D imaging for implant and surgical planning." },
  { name: "CAD/CAM", desc: "Same-day ceramic crowns milled in-clinic." },
];

export function ServicesPage() {
  useReveal();
  return (
    <main className="page">
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="blue" />
        <div className="container">
          <span className="label" style={{ color: "var(--blue-primary)" }}>Services</span>
          <h1 className="page-title" data-reveal>Comprehensive care, <em>beautifully delivered</em>.</h1>
          <p className="page-sub" data-reveal>Twelve specialist treatments. One promise: precision, calm and comfort.</p>
        </div>
      </section>

      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="teal" />
        <div className="container">
          <div className="svc-grid">
            {services.map((s, i) => (
              <article className="svc-card svc-card--fancy" data-reveal key={i}>
                <div className="svc-card-glow" />
                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="svc-icon">{s.icon}</div>
                <h3 className="svc-title">{s.title}</h3>
                <p className="svc-desc">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-off" style={{ position: "relative", overflow: "hidden" }}>
        <Decor />
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="label">Our Technology</span>
            <h2>Where precision meets care.</h2>
            <p>We invest in the world's best dental technology so you receive treatments that are faster, gentler and more accurate.</p>
          </div>
          <div className="tech-grid">
            {tech.map((t, i) => (
              <div className="tech-card" data-reveal key={i}>
                <div className="tech-icon"><ScanIcon /></div>
                <h4>{t.name}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link to="/contact" hash="appointment" className="btn btn-primary">Book your visit</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
