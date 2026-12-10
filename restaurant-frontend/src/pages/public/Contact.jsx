import { Clock3, MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return <section className="section-wrap contact-page">
    <div className="page-heading"><span className="section-kicker">COME SAY HELLO</span><h1>We'd love to<br/><em>see you soon.</em></h1><p>Questions, feedback or planning a visit? Get in touch with our team.</p></div>
    <div className="contact-grid">
      <article><MapPin/><span>FIND US</span><h3>Visit the bistro</h3><p>Add your restaurant's full street address here.</p></article>
      <article><Phone/><span>CALL US</span><h3>Let's talk</h3><p>+92 300 0000000</p></article>
      <article><Mail/><span>EMAIL</span><h3>Drop us a line</h3><p>hello@bistrodelight.example</p></article>
      <article><Clock3/><span>OPENING HOURS</span><h3>When we're here</h3><p>Update with your restaurant's opening hours.</p></article>
    </div>
    <p className="contact-note">The address, phone number, email and opening hours above are sample details. Replace them with your restaurant's real information before publishing.</p>
  </section>;
}
