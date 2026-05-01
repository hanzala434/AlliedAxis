import Image from "next/image";
import { deliveredSection, deliveredServices } from "@/lib/site-services";

export default function Features() {
  const [row1, row2] = [deliveredServices.slice(0, 2), deliveredServices.slice(2, 4)];

  return (
    <section id="services" className="feature-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="feature-content-wrap">
          <div className="feature-section-overview">
            <div
              fade-up="true"
              className="section-details w-variant-00f4c875-a668-8d73-2023-49a74906a628"
            >
              <div className="section-title-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <h2
                  title-anim="true"
                  className="h2 section-title w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  {deliveredSection.title}
                </h2>
              </div>
              <div className="section-para-wrap w-variant-00f4c875-a668-8d73-2023-49a74906a628">
                <p
                  text-anim="true"
                  className="text-regular section-para w-variant-00f4c875-a668-8d73-2023-49a74906a628"
                >
                  {deliveredSection.subtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="feature-grid-wrap">
            <div className="feature-grid">
              {row1.map((item) => (
                <div key={item.title} fade-up="true" className="feature-item">
                  <div className="feature-item-banner-wrap">
                    <Image
                      loading={item.loading}
                      src={item.imageSrc}
                      alt={item.title}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes={item.sizes}
                      className="feature-item-banner"
                    />
                  </div>
                  <div className="feature-item-body">
                    <h4 className="h4 weight-semi-bold">{item.title}</h4>
                    <p className="text-regular feature-item-para">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="feature-grid grid-reverse">
              {row2.map((item) => (
                <div key={item.title} fade-up="true" className="feature-item">
                  <div className="feature-item-banner-wrap">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes={item.sizes}
                      loading={item.loading}
                      className="feature-item-banner"
                    />
                  </div>
                  <div className="feature-item-body">
                    <h4 className="h4 weight-semi-bold">{item.title}</h4>
                    <p className="text-regular feature-item-para">{item.description}</p>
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
