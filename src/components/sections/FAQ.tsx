"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

import { siteFaqs } from "@/lib/site-faq";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

function FAQItem({
  faq,
  isOpen,
  onToggle,
  lottieData,
}: {
  faq: { q: string; a: string };
  isOpen: boolean;
  onToggle: () => void;
  lottieData: object | null;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div
      group-fade-up-item="true"
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      className={`faq-item w-inline-block w-tab-link${isOpen ? " w--current" : ""}`}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      style={{ cursor: "pointer" }}
    >
      <div className="faq-item-head">
        <div className="text-extra-large">{faq.q}</div>
        <div className="faq-item-icon-wrap">
          {lottieData ? (
            <Lottie
              animationData={lottieData}
              loop={false}
              autoplay={isOpen}
              className="faq-item-icon"
              style={{ width: 32, height: 32 }}
            />
          ) : (
            <div
              className="faq-item-icon"
              style={{ width: 32, height: 32, fontSize: 20, textAlign: "center", lineHeight: "32px" }}
            >
              {isOpen ? "−" : "+"}
            </div>
          )}
        </div>
      </div>
      <div
        ref={bodyRef}
        className="faq-item-toggle"
        style={{
          overflow: "hidden",
          maxHeight: isOpen ? "720px" : "0px",
          transition: "max-height 0.35s ease",
        }}
      >
        <div className="faq-item-body">
          <p className="text-regular">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lottieData, setLottieData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/js/opten-close.json")
      .then((r) => r.json())
      .then(setLottieData)
      .catch(() => null);
  }, []);

  return (
    <section className="faq-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="faq-content-wrap">
          {/* Left: header + CTA */}
          <div className="faq-section-overview">
            <div>
              <div
                fade-up="true"
                className="section-details w-variant-fc5462f3-0670-b501-d3f3-af6cae25abb5"
              >
                <div className="section-title-wrap w-variant-fc5462f3-0670-b501-d3f3-af6cae25abb5">
                  <h2 title-anim="true" className="h2 section-title">
                    Frequently asked questions
                  </h2>
                </div>
                <div className="section-para-wrap w-variant-fc5462f3-0670-b501-d3f3-af6cae25abb5">
                  <p
                    text-anim="true"
                    className="text-regular section-para w-variant-fc5462f3-0670-b501-d3f3-af6cae25abb5"
                  >
                    Have a question? Reach out—our team will get back to you with clear next steps.
                  </p>
                </div>
              </div>
            </div>
            <div fade-up="true">
              <Link href="/contact" className="button w-inline-block">
                <div className="button-text-wrap">
                  <div className="button-text-switch">
                    <div className="button-text first-text">Contact us</div>
                    <div className="button-text second-text">Contact us</div>
                  </div>
                </div>
                <div className="button-bg" />
              </Link>
            </div>
          </div>

          {/* Right: FAQ accordion */}
          <div className="w-tabs">
            <div group-fade-up-parent="true" className="faq-item-wrap w-tab-menu">
              {siteFaqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  faq={faq}
                  isOpen={activeIdx === i}
                  onToggle={() => setActiveIdx(activeIdx === i ? -1 : i)}
                  lottieData={lottieData}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
