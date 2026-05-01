"use client";

import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    tab: "Tab 1",
    profile: "/images/profile-20-1-.avif",
    quote:
      "AlliedAxis took us from a rough idea to a production web app on schedule. Their team asked the right questions early, kept communication tight, and the codebase we inherited is actually maintainable.",
    name: "Daniel Carter",
    role: "Operations Manager, CloudBridge Technologies",
  },
  {
    tab: "Tab 2",
    profile: "/images/profile-20-6-.avif",
    quote:
      "We needed a headless storefront and clearer UX without pausing sales. They redesigned the flow, integrated our stack, and our checkout completion improved noticeably within the first release.",
    name: "Emily Rodriguez",
    role: "Customer Experience Director, Northline Retail",
  },
  {
    tab: "Tab 3",
    profile: "/images/profile-20-3-.avif",
    quote:
      "The AI integration was the scary part for us—security, latency, and guardrails. AlliedAxis wired the models into our APIs with logging and fallbacks we could defend to our board.",
    name: "Michael Thompson",
    role: "VP of Engineering, LedgerWorks",
  },
  {
    tab: "Tab 4",
    profile: "/images/profile-20-8-.avif",
    quote:
      "From CI/CD to staging and production, they brought discipline we didn’t have in-house. Releases stopped being stressful events, and we finally had visibility when something broke.",
    name: "Sophia Reynolds",
    role: "Chief Technology Officer, Elevate Digital Systems",
  },
  {
    tab: "Tab 5",
    profile: "/images/profile-20-7-.avif",
    quote:
      "Our chat and voice assistant went from demo to real customers without hand-holding every week. They tuned prompts, connected tools, and stayed on call when traffic spiked.",
    name: "James Okonkwo",
    role: "Head of Product, SaaSFlow",
  },
];

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState(2);

  const active = testimonials[activeTab];

  return (
    <section id="testimonials" className="testimonial-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="testimonial-content-wrap">
          <div fade-up="true" className="testimonial-section-overview">
            <h2 title-anim="true" className="h2">
              Teams that ship with AlliedAxis
            </h2>
          </div>

          <div fade-up="true" className="testimonial-tabs w-tabs">
            <div className="testimonial-tabs-column">
              <div
                id="testimonial-quote-panel"
                role="tabpanel"
                aria-labelledby={`testimonial-tab-${activeTab}`}
              >
                <div key={activeTab} className="testimonial-content-fade">
                  <div className="testimonial-item">
                    <div className="testimonial-item-stars" aria-hidden>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Image
                          key={i}
                          src="/images/star.svg"
                          loading="lazy"
                          alt=""
                          width={20}
                          height={20}
                          className="testimonial-item-star"
                        />
                      ))}
                    </div>
                    <p className="h4">{active.quote}</p>
                    <div className="testimonial-author-details">
                      <div className="text-regular weight-medium white">{active.name}</div>
                      <div className="text-extra-small">{active.role}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="testimonial-tabs-menu"
                role="tablist"
                aria-label="Choose testimonial"
              >
                {testimonials.map((t, i) => (
                  <button
                    key={t.tab}
                    type="button"
                    role="tab"
                    id={`testimonial-tab-${i}`}
                    aria-selected={activeTab === i}
                    aria-controls="testimonial-quote-panel"
                    onClick={() => setActiveTab(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    className={`testimonial-avatar-btn${activeTab === i ? " is-active" : ""}`}
                  >
                    <Image
                      src={t.profile}
                      loading="lazy"
                      alt=""
                      width={72}
                      height={72}
                      className="testimonial-avatar-img image"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
