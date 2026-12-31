/**
 * Native CSS architectural preview for Project #9 (Personal Portfolio System),
 * replacing the mismatched Deadpool avatar asset in the archive card and drawer.
 */
export function PortfolioMiniPreview() {
  return (
    <div className="mini-portfolio" aria-hidden="true">
      <div className="mini-nav">
        <span className="mini-dots">
          <i />
          <i />
          <i />
        </span>
        <span>portfolioakshay.in</span>
      </div>
      <div className="mini-hero-box">
        <span className="mini-hero-kicker">Dual-Theme Architecture · v2</span>
        <div className="mini-hero-name">Akshaysinh Rajput</div>
        <div className="mini-hero-meta">
          <span>light-dark()</span>
          <span>View Transitions</span>
          <span>GSAP + Lenis</span>
          <span>Canvas2D</span>
        </div>
      </div>
    </div>
  );
}
