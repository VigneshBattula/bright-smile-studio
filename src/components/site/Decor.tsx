// Rotating blurred decorative orbs for premium feel.
// Place inside any relatively-positioned container.
type Variant = "blue" | "teal" | "mix";

export function Decor({ variant = "mix" }: { variant?: Variant }) {
  return (
    <div className="decor" aria-hidden="true">
      <span className={`decor-orb decor-orb--tl decor-orb--${variant}`} />
      <span className={`decor-orb decor-orb--br decor-orb--${variant === "mix" ? "teal" : variant}`} />
      <span className={`decor-ring decor-ring--tr`} />
      <span className={`decor-ring decor-ring--bl`} />
    </div>
  );
}
