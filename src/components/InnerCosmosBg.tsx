/**
 * Shared deep-space backdrop for inner pages, matching the solar-system homepage:
 * #020617 void, soft electric / violet / gold nebula glow, and a delicate starfield.
 * Decorative only. The homepage draws its own background and does not use this.
 */
export function InnerCosmosBg() {
  return (
    <div className="inner-cosmos" aria-hidden="true" role="presentation">
      <div className="inner-cosmos-glow" />
      <div className="inner-cosmos-stars" />
    </div>
  );
}
