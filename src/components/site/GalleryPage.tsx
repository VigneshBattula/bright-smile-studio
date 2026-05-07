import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Decor } from "./Decor";
import { useReveal } from "./SiteChrome";
import b1 from "@/assets/before-1.jpg";
import a1 from "@/assets/after-1.jpg";
import b2 from "@/assets/before-2.jpg";
import a2 from "@/assets/after-2.jpg";
import b3 from "@/assets/before-3.jpg";
import a3 from "@/assets/after-3.jpg";

const cases = [
  { before: b1, after: a1, title: "Whitening", desc: "Yellow stains lifted in a single in-clinic session." },
  { before: b2, after: a2, title: "Veneers", desc: "Chips and gaps closed with porcelain veneers." },
  { before: b3, after: a3, title: "Aligners", desc: "Straightened with clear aligners over 9 months." },
  { before: b1, after: a1, title: "Deep Cleaning", desc: "Tartar removal and gum restoration." },
  { before: b2, after: a2, title: "Smile Design", desc: "Full cosmetic makeover with custom planning." },
  { before: b3, after: a3, title: "Orthodontics", desc: "Bite corrected and aligned naturally." },
];

export function GalleryPage() {
  useReveal();
  return (
    <main className="page">
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="blue" />
        <div className="container">
          <span className="label" style={{ color: "var(--blue-primary)" }}>Smile Gallery</span>
          <h1 className="page-title" data-reveal>Real patients. <em>Real transformations.</em></h1>
          <p className="page-sub" data-reveal>Drag the slider on each image to reveal the before and after.</p>
        </div>
      </section>

      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="teal" />
        <div className="container">
          <div className="gallery-grid">
            {cases.map((c, i) => (
              <div data-reveal key={i}>
                <BeforeAfter before={c.before} after={c.after} />
                <div style={{ marginTop: 14 }}>
                  <strong style={{ color: "var(--slate-900)" }}>{c.title}</strong>
                  <p style={{ fontSize: 14, color: "var(--slate-500)", margin: "4px 0 0" }}>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 64 }}>
            <Link to="/contact" hash="appointment" className="btn btn-primary">Start your transformation</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pct, setPct] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(5, Math.min(95, x)));
  };
  return (
    <div className="ba ba--photo" ref={ref} onPointerMove={(e) => e.buttons === 1 && drag(e)} onPointerDown={drag}>
      <img src={after} alt="After" className="ba-photo" loading="lazy" />
      <div className="ba-clip" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
        <img src={before} alt="Before" className="ba-photo" loading="lazy" />
      </div>
      <span className="ba-tag ba-tag--before" style={{ opacity: pct > 15 ? 1 : 0 }}>Before</span>
      <span className="ba-tag ba-tag--after" style={{ opacity: pct < 85 ? 1 : 0 }}>After</span>
      <div className="ba-handle" style={{ left: `${pct}%` }} />
    </div>
  );
}
