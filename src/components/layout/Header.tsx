"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuJson, setMenuJson] = useState<object | null>(null);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isOverHero, setIsOverHero] = useState(pathname === "/");

  useEffect(() => {
    fetch("/js/menu-.json")
      .then((r) => r.json())
      .then(setMenuJson)
      .catch(() => null);
  }, []);

  /** Close drawer after route change — avoids setState in Link onClick racing Next.js navigation */
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 991px)");
    const syncBodyScroll = () => {
      if (mq.matches && mobileOpen) document.body.style.overflow = "hidden";
      else document.body.style.overflow = "";
    };
    syncBodyScroll();
    mq.addEventListener("change", syncBodyScroll);
    return () => {
      mq.removeEventListener("change", syncBodyScroll);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const isHomePage = pathname === "/";
    let lastScrollY = window.scrollY;

    const updateHeaderState = () => {
      const currentScrollY = window.scrollY;
      const heroSection = document.querySelector(".home-hero-section");
      const heroTransparentLimit =
        heroSection instanceof HTMLElement ? heroSection.offsetTop + 80 : 0;

      setIsOverHero(isHomePage && currentScrollY <= heroTransparentLimit);

      if (mobileOpen || currentScrollY < 24) {
        setIsHeaderHidden(false);
      } else if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsHeaderHidden(true);
      } else if (currentScrollY < lastScrollY) {
        setIsHeaderHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, [pathname, mobileOpen]);

  return (
    <header
      className={`header-section${isHeaderHidden ? " is-hidden" : ""}${
        isOverHero ? " is-over-hero" : ""
      }${mobileOpen ? " mobile-nav-is-open" : ""}`}
    >
      <div
        className="mobile-nav-backdrop"
        aria-hidden
        onClick={() => setMobileOpen(false)}
      />

      <div role="banner" className="header-nav w-nav">
        <div className="container w-container">
          <div className="header-nav-content-wrap">
            <div className="nav-content-wrap">
              <Link
                href="/"
                className={`nav-logo-link w-nav-brand${pathname === "/" ? " w--current" : ""}`}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                <Image
                  src="/images/logo.png"
                  alt="AlliedAxis"
                  width={264}
                  height={66}
                  style={{ height: "auto", width: "auto", maxHeight: 56 }}
                  className="nav-logo"
                  priority
                />
              </Link>

              <nav role="navigation" className="nav-offcanvas w-nav-menu">
                <div className="mobile-nav-close-row">
                  <button
                    type="button"
                    className="mobile-nav-close-btn"
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="nav-toggle-close-icon" aria-hidden />
                  </button>
                </div>
                <div className="nav-menu-with-btn">
                  <div className="nav-menu-inner">
                    <div className="nav-menu">
                      {navLinks.map((p) => {
                        const isCurrent = p.href === "/" ? pathname === "/" : false;
                        return (
                          <Link
                            key={p.href}
                            href={p.href}
                            className={`nav-link w-nav-link${isCurrent ? " w--current" : ""}`}
                            aria-current={isCurrent ? "page" : undefined}
                            onClick={() => setMobileOpen(false)}
                          >
                            {p.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="desktop-hidden">
                    <Link
                      href="/contact"
                      className="button w-inline-block"
                      onClick={() => setMobileOpen(false)}
                    >
                      <div className="button-text-wrap">
                        <div className="button-text-switch">
                          <div className="button-text first-text">Book a Demo</div>
                          <div className="button-text second-text">Book a Demo</div>
                        </div>
                      </div>
                      <div className="button-bg" />
                    </Link>
                  </div>
                </div>
              </nav>

              <div className="nav-btn-inner">
                <Link
                  href="/contact"
                  className="button w-variant-b0fff8c7-2f2a-2b98-9255-dbe5a5319f5e w-inline-block"
                >
                  <div className="button-text-wrap w-variant-b0fff8c7-2f2a-2b98-9255-dbe5a5319f5e">
                    <div className="button-text-switch">
                      <div className="button-text first-text">Get Started</div>
                      <div className="button-text second-text">Get Started</div>
                    </div>
                  </div>
                  <div className="button-bg w-variant-b0fff8c7-2f2a-2b98-9255-dbe5a5319f5e" />
                </Link>
              </div>

              <div className="hamburger-trigger-wrap">
                <button
                  type="button"
                  aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                  aria-expanded={mobileOpen}
                  className={`hamburger-trigger w-nav-button${mobileOpen ? " w--open" : ""}`}
                  onClick={() => setMobileOpen((p) => !p)}
                >
                  {menuJson ? (
                    <Lottie
                      animationData={menuJson}
                      loop={false}
                      autoplay={false}
                      className="hamburger-lottie-icon"
                      style={{ width: 22, height: 22 }}
                    />
                  ) : (
                    <div className="hamburger-fallback-icon" aria-hidden>
                      <span />
                      <span />
                      <span />
                    </div>
                  )}
                </button>
              </div>
            </div>

            <div className="header-nav-bg">
              <div className="header-nav-bg-gradiant" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
