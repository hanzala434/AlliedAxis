import Image from "next/image";
import { partnerSection, partnerServiceCards } from "@/lib/site-services";

export default function Services() {
  return (
    <section id="about" className="service-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="service-content-wrap">
          <div className="service-section-overview">
            <div
              fade-up="true"
              className="section-details w-variant-00f4c875-a668-8d73-2023-49a74906a628"
            >
              <div className="section-title-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <h2
                  title-anim="true"
                  className="h2 section-title w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  {partnerSection.title}
                </h2>
              </div>
              <div className="section-para-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <p
                  text-anim="true"
                  className="text-regular section-para w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  {partnerSection.subtitle}
                </p>
              </div>
            </div>
          </div>

          <div fade-up="true" className="service-grid">
            <div fade-up="true">
              <h4 className="h4 service-support-title">{partnerSection.uiUxTitle}</h4>
              <ul role="list" className="service-support-feature-list">
                {partnerSection.uiUxBullets.map((line) => (
                  <li key={line} className="text-regular">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div group-fade-up-parent="true" className="service-item-wrap">
              {partnerServiceCards.map((item) => (
                <div key={item.title} group-fade-up-item="true" className="service-item">
                  <Image
                    loading="lazy"
                    alt=""
                    src={item.icon}
                    width={40}
                    height={40}
                    className="service-item-icon"
                  />
                  <div className="service-item-vr" />
                  <div className="service-item-title-with-para">
                    <h4 className="text-regular weight-semi-bold service-item-title">
                      {item.title}
                    </h4>
                    <p className="text-extra-small">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
