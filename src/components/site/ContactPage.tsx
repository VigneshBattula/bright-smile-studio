import { Decor } from "./Decor";
import { useReveal } from "./SiteChrome";
import { PinIcon, PhoneIcon, MailIcon } from "./Icons";

const services = [
  "Gum Disease Treatment", "Dental Implants", "Cosmetic Smile Design",
  "Teeth Whitening", "Braces & Aligners", "Root Canal Therapy",
  "Crowns & Bridges", "Porcelain Veneers", "Pediatric Dentistry",
  "Wisdom Tooth Removal", "Full Mouth Rehab", "Emergency Care",
];

export function ContactPage() {
  useReveal();
  return (
    <main className="page">
      <section className="page-hero" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="blue" />
        <div className="container">
          <span className="label" style={{ color: "var(--blue-primary)" }}>Visit Us</span>
          <h1 className="page-title" data-reveal>Find your way to a <em>healthier smile</em>.</h1>
          <p className="page-sub" data-reveal>Walk in, call, or book online — we reply within 2 hours.</p>
        </div>
      </section>

      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        <Decor />
        <div className="container">
          <div className="contact-grid">
            <div className="map" data-reveal>
              <iframe
                title="La Dent Clinic Location"
                loading="lazy"
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Hyderabad,Telangana"
                allowFullScreen
              />
            </div>
            <div className="contact-card" data-reveal>
              <h3>La Dent Clinic</h3>
              <div className="contact-row"><PinIcon width={20} height={20} /><div>Plot 42, Jubilee Hills Road No. 36,<br />Hyderabad, Telangana 500033</div></div>
              <div className="contact-row"><PhoneIcon width={20} height={20} /><a href="tel:+919999999999">+91 99999 99999</a></div>
              <div className="contact-row"><MailIcon width={20} height={20} /><a href="mailto:hello@ladent.in">hello@ladent.in</a></div>
              <h4 style={{ fontFamily: "Outfit", fontSize: 14, marginTop: 24, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--slate-500)" }}>Clinic Hours</h4>
              <div className="hours">
                {[["Mon","9:30 — 8:30","open"],["Tue","9:30 — 8:30","open"],["Wed","9:30 — 8:30","open"],["Thu","9:30 — 8:30","open"],["Fri","9:30 — 8:30","open"],["Sat","10:00 — 6:00","open"],["Sun","Closed","closed"]].map(([d, h, c]) => (
                  <div className={c} key={d}><span>{d}</span><span>{h}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-off" id="appointment" style={{ position: "relative", overflow: "hidden" }}>
        <Decor variant="teal" />
        <div className="container appt-grid">
          <div data-reveal>
            <span className="label" style={{ color: "var(--blue-primary)" }}>Book a visit</span>
            <h2 className="font-display" style={{ fontSize: "clamp(34px,4.5vw,52px)", marginTop: 12 }}>Your perfect smile is one call away.</h2>
            <p style={{ color: "var(--slate-500)", fontWeight: 300, marginTop: 16 }}>Tell us a little about you and our team will confirm your appointment within 2 hours.</p>
            <ul className="benefits">
              <li>Free initial consultation & smile assessment</li>
              <li>Transparent treatment plan with photos</li>
              <li>No-cost EMI on every major treatment</li>
              <li>Same-day emergency appointments</li>
              <li>Cashless insurance with all major providers</li>
            </ul>
          </div>
          <form className="form" data-reveal onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll confirm within 2 hours."); }}>
            <div className="field"><input id="n" type="text" required placeholder=" " /><label htmlFor="n">Full Name</label></div>
            <div className="field"><input id="p" type="tel" required placeholder=" " /><label htmlFor="p">Phone</label></div>
            <div className="field"><input id="e" type="email" placeholder=" " /><label htmlFor="e">Email</label></div>
            <div className="field"><select id="s" required defaultValue=""><option value="" disabled></option>{services.map(s => <option key={s}>{s}</option>)}</select><label htmlFor="s">Service</label></div>
            <div className="field"><input id="d" type="date" required placeholder=" " /><label htmlFor="d">Preferred Date</label></div>
            <div className="field"><textarea id="m" placeholder=" " /><label htmlFor="m">Message (optional)</label></div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "16px" }}>Request Appointment →</button>
          </form>
        </div>
      </section>
    </main>
  );
}
