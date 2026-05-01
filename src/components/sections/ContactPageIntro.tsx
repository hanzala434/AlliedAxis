export default function ContactPageIntro() {
  return (
    <div className="contact-section-details">
      <h1 hero-title-anim="true" className="h1">
        Contact us
      </h1>
      <p text-anim="true" className="text-regular contact-hero-para">
        Visit our hub in San Francisco or write to{" "}
        <a href="mailto:alliedaxis@test.com" className="link-anim">
          alliedaxis@test.com
        </a>
        . Messages from the form are delivered to the same inbox when email is configured on the
        server.
      </p>
    </div>
  );
}
