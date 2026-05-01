import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="home-hero-section">
      <div className="w-layout-blockcontainer container w-container">
        <div group-fade-up-parent="true" className="home-hero-content-wrap">
          {/* Details + CTA */}
          <div className="home-hero-overview">
            <div group-fade-up-item="true" className="home-hero-details">
              <div className="hero-details">
                <h2 hero-title-anim="true" className="h1 hero-title">
                  Built Different. Built to Last.
                </h2>
                <p hero-subheading-anim="true" className="text-regular hero-para">
                  From web and ecommerce to AI integrations, conversational experiences, and DevOps—we
                  help you research, ship, and improve with one accountable team.
                </p>
              </div>
            </div>
            <div group-fade-up-item="true" className="home-hero-button">
              <Link href="/#contact" className="button w-inline-block">
                <div className="button-text-wrap">
                  <div className="button-text-switch">
                    <div className="button-text first-text">Start a project</div>
                    <div className="button-text second-text">Start a project</div>
                  </div>
                </div>
                <div className="button-bg" />
              </Link>
            </div>
          </div>
          {/* Brand marquee */}
          <div group-fade-up-item="true" className="brand-marquee">
            <div marquee-slide-left="true" className="brand-marquee-truck">
              {[2, 3, 4, 3, 1].map((n, i) => (
                <Image
                  key={i}
                  src={`/images/trusted-brand-20-${n}-.svg`}
                  loading="lazy"
                  width={120}
                  height={40}
                  style={{ width: "auto", height: "auto" }}
                  alt="Trusted Brand Logo"
                  className="brand-marquee-logo"
                />
              ))}
            </div>
            <div marquee-slide-left="true" className="brand-marquee-truck">
              {[2, 3, 4, 3, 1].map((n, i) => (
                <Image
                  key={i}
                  src={`/images/trusted-brand-20-${n}-.svg`}
                  loading="lazy"
                  width={120}
                  height={40}
                  style={{ width: "auto", height: "auto" }}
                  alt="Trusted Brand Logo"
                  className="brand-marquee-logo"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
