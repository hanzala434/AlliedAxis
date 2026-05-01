import Image from "next/image";
import LetsTalkChatbox from "@/components/sections/LetsTalkChatbox";

export default function CtaSection() {
  return (
    <section id="contact" className="cta-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="cta-content-wrap">
          <div className="cta-top-shape-wrap">
            <Image
              loading="lazy"
              alt=""
              src="/images/cta-icon.png"
              width={80}
              height={80}
              className="cta-top-shape"
            />
          </div>
          <h2 title-anim="true" className="h1">
            Let&apos;s talk
          </h2>
          <LetsTalkChatbox />
        </div>
      </div>
      <div className="cta-overlay" />
    </section>
  );
}
