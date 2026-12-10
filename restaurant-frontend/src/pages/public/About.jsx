import { ChefHat, Leaf, HeartHandshake } from "lucide-react";

export default function About() {
  return <section className="section-wrap story-page">
    <div className="page-heading"><span className="section-kicker">OUR STORY</span><h1>Rooted in flavour.<br/><em>Made for sharing.</em></h1><p>We are here to make everyday dining feel a little more special.</p></div>
    <div className="story-visual"></div>
    <div className="story-copy"><div><span className="section-kicker">A PLACE AT OUR TABLE</span><h2>Hospitality is our<br/><em>favourite ingredient.</em></h2></div><p>Bistro Delight was built around a simple idea: good food brings people together. Our kitchen celebrates fresh ingredients, thoughtful preparation and the joy of sharing a meal. Whether you are stopping by for a quick lunch or gathering with friends, we want every visit to feel welcoming.</p></div>
    <div className="feature-grid story-features"><article><Leaf/><h3>Our ingredients</h3><p>Freshness and quality guide what we put on every plate.</p></article><article><ChefHat/><h3>Our kitchen</h3><p>We cook with curiosity, consistency and attention to detail.</p></article><article><HeartHandshake/><h3>Our promise</h3><p>Friendly service and a comfortable place to come together.</p></article></div>
  </section>;
}
