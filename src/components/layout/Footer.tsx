import Link from "next/link";
import Image from "next/image";

const companyLinkColumns = [
  [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
  ],
  [
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="footer-left-content">
          <div group-fade-up-parent="true" className="footer-top">
            <div group-fade-up-item="true" className="footer-details">
              <Link href="/" className="w-inline-block">
                <Image
                  src="/images/logo.png"
                  loading="lazy"
                  alt="AlliedAxis"
                  width={364}
                  height={450}
                  style={{ height: "auto", width: "auto", maxHeight: 106 }}
                />
              </Link>
              <p className="text-regular">
                AlliedAxis designs and builds web products, ecommerce, AI integrations, and reliable
                infrastructure—so your team can ship faster with confidence.
              </p>
            </div>

            <div group-fade-up-item="true" className="footer-menu-inner">
              <div className="footer-menu-wrap">
                <div className="footer-menu-title">Company</div>
                <div className="footer-menu-columns">
                  {companyLinkColumns.map((column, colIndex) => (
                    <div key={colIndex} className="footer-menu">
                      {column.map((l) => (
                        <Link key={l.href} href={l.href} className="footer-link w-inline-block">
                          <div>{l.label}</div>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom footer-bottom-copyright">
            <p className="text-small footer-copyright-text">© 2026 AlliedAxis. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
