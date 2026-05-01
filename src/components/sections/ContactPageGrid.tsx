import ContactForm from "@/components/contact/ContactForm";
import ContactMapEmbed from "@/components/contact/ContactMapEmbed";

export default function ContactPageGrid() {
  return (
    <div group-fade-up-parent="true" className="contact-page-main-grid">
      <div group-fade-up-item="true" className="contact-page-location">
        <p className="text-regular weight-semi-bold" style={{ marginBottom: "0.75rem" }}>
          Location
        </p>
        <p className="text-extra-small" style={{ marginBottom: "1rem" }}>
          548 Market St, San Francisco, CA (example)—remote-first teams welcome.
        </p>
        <ContactMapEmbed title="alliedaxis office map" height={400} />
      </div>

      <div group-fade-up-item="true">
        <ContactForm />
      </div>
    </div>
  );
}
