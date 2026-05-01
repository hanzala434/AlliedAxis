import Link from "next/link";

const steps = [
  {
    key: "research",
    className: "plan-item item-first",
    headClassName: "plan-item-head",
    name: "Research & Strategize",
    desc: "We align on goals, users, and constraints before a line of code ships.",
    step: "01",
    btnLabel: "Get started",
    btnClass: "button w-variant-03201ff5-a965-2fde-273e-71856177c157 w-inline-block",
    btnTextClass: "button-text-wrap w-variant-03201ff5-a965-2fde-273e-71856177c157",
    btnBgClass: "button-bg w-variant-03201ff5-a965-2fde-273e-71856177c157",
    features: [
      "Discovery workshops and stakeholder interviews",
      "Technical and UX requirements mapping",
      "Roadmap, risks, and success metrics defined up front",
    ],
  },
  {
    key: "develop",
    className: "plan-item pro-item",
    headClassName: "plan-item-head pro-item",
    name: "Develop & Implement",
    desc: "We design, build, and integrate in tight loops with your team.",
    step: "02",
    btnLabel: "Talk to us",
    btnClass: "button w-inline-block",
    btnTextClass: "button-text-wrap",
    btnBgClass: "button-bg",
    features: [
      "Design systems, APIs, and AI integrations built to spec",
      "Iterative delivery with reviews and QA",
      "Deployments aligned to your infrastructure and DevOps practices",
    ],
  },
  {
    key: "measure",
    className: "plan-item item-last",
    headClassName: "plan-item-head",
    name: "Measure & Improve",
    desc: "We validate impact and refine what we ship based on real usage.",
    step: "03",
    btnLabel: "Get started",
    btnClass: "button w-variant-03201ff5-a965-2fde-273e-71856177c157 w-inline-block",
    btnTextClass: "button-text-wrap w-variant-03201ff5-a965-2fde-273e-71856177c157",
    btnBgClass: "button-bg w-variant-03201ff5-a965-2fde-273e-71856177c157",
    features: [
      "Analytics, monitoring, and KPIs tied to your objectives",
      "Feedback loops and prioritized improvements",
      "Ongoing optimization of UX, performance, and reliability",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="plan-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="plan-content-wrap">
          {/* Section header */}
          <div className="plan-section-overview">
            <div
              fade-up="true"
              className="section-details w-variant-00f4c875-a668-8d73-2023-49a74906a628"
            >
              <div className="section-title-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <h2
                  title-anim="true"
                  className="h2 section-title w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  How we deliver solutions
                </h2>
              </div>
              <div className="section-para-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <p
                  text-anim="true"
                  className="text-regular section-para w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  A clear three-step path from insight to shipped product—and continuous improvement.
                </p>
              </div>
            </div>
          </div>

          {/* Steps grid */}
          <div fade-up="true" className="plan-item-grid">
            {steps.map((step) => (
              <div key={step.key} className={step.className}>
                <div className={step.headClassName}>
                  <div className="plan-item-name-with-para">
                    <h3 className="text-extra-large white">{step.name}</h3>
                    <p className="text-regular">{step.desc}</p>
                  </div>
                  <div className="plan-item-price-inner">
                    <h4 className="h2 plan-item-price">{step.step}</h4>
                    <div className="text-regular plan-item-price-type">/ step</div>
                  </div>
                  <div className="plan-item-btn-wrap">
                    <Link href="/#contact" className={step.btnClass}>
                      <div className={step.btnTextClass}>
                        <div className="button-text-switch">
                          <div className="button-text first-text">{step.btnLabel}</div>
                          <div className="button-text second-text">{step.btnLabel}</div>
                        </div>
                      </div>
                      <div className={step.btnBgClass} />
                    </Link>
                  </div>
                </div>
                <ul role="list" className="plan-item-feature-list">
                  {step.features.map((f) => (
                    <li key={f} className="plan-item-feature-item">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
