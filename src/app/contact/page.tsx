import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactPageIntro from "@/components/sections/ContactPageIntro";
import ContactPageGrid from "@/components/sections/ContactPageGrid";

export const metadata: Metadata = {
  title: "Contact | alliedaxis",
  description: "Reach alliedaxis—visit our San Francisco hub or send a message.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="page-contact">
        <section className="contact-section">
          <div className="w-layout-blockcontainer container w-container">
            <div className="contact-content-wrap">
              <ContactPageIntro />
              <ContactPageGrid />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
