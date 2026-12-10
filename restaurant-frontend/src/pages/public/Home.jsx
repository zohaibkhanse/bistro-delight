import { Link } from "react-router-dom";
import { ArrowUpRight, Leaf, ChefHat, Heart } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow light-eyebrow"><i/> A TABLE WORTH GATHERING AROUND</span>
          <h1>Good food.<br/><em>Good company.</em><br/>Great memories.</h1>
          <p>Seasonal ingredients, thoughtful recipes and warm hospitality — all served with a little extra love.</p>
          <div className="hero-actions"><Link to="/menu" className="button button-gold">Discover our menu <ArrowUpRight size={17}/></Link><Link to="/about" className="text-link light-link">Our story <span>→</span></Link></div>
          <div className="hero-note"><span>✳</span> FRESHLY PREPARED, EVERY DAY</div>
        </div>
        <div className="hero-photo"><div className="photo-caption"><span>01 / 03</span><b>Made with care, served with joy.</b></div></div>
      </section>
      <section className="intro-section section-wrap">
        <div className="section-kicker">THE BISTRO EXPERIENCE</div>
        <div className="intro-grid"><h2>More than a meal.<br/><em>A moment to savour.</em></h2><div><p className="lead">At Bistro Delight, we believe the best memories begin around a table. We bring fresh flavours, familiar comfort and a touch of creativity to every plate.</p><Link to="/about" className="text-link">Get to know us <span>→</span></Link></div></div>
        <div className="feature-grid">
          <article><Leaf/><h3>Fresh ingredients</h3><p>Thoughtfully selected ingredients, prepared fresh for every service.</p></article>
          <article><ChefHat/><h3>Made with passion</h3><p>Recipes shaped by curiosity, craft and a love of good food.</p></article>
          <article><Heart/><h3>Warm hospitality</h3><p>A welcoming place for everyday meals and special occasions.</p></article>
        </div>
      </section>
      <section className="menu-callout"><div><span className="section-kicker light-eyebrow">SOMETHING DELICIOUS AWAITS</span><h2>Your next favourite<br/><em>is on the menu.</em></h2><Link to="/menu" className="button button-gold">Explore the menu <ArrowUpRight size={17}/></Link></div></section>
    </>
  );
}
