import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__in">
        <div className="hero__copy">
          <span className="eyebrow">Verified causes · Transparent impact</span>
          <h1><span>Every</span> <span>person</span> <span>deserves</span> <span>food,</span> <span>shelter</span> <span>and</span> <span><em>dignity.</em></span></h1>
          <p className="hero__lead">We reach people in need with food, education and a way back to a stable life. Your donation goes straight to the cause you choose.</p>
          <div className="row"><Link to="/campaigns" className="btn btn--accent">Donate now</Link><a href="#how" className="btn btn--line-light">How it works</a></div>
          <div className="hero__points"><span>80G tax receipt</span><span>Secure payments</span><span>Regular updates</span></div>
        </div>
        <div className="hero__art">
          <div className="hero__arch" data-slider="" data-interval="4500">
            <div className="hero__slides" data-slider-track="">
              <img src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" className="is-active" style={{ objectPosition: '30% center' }} />
              <img src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" style={{ objectPosition: 'center' }} />
              <img src="/assets/images/women-group.jpg" alt="Women of a community group sitting together in a circle" style={{ objectPosition: '70% center' }} />
              <img src="/assets/images/outdoor-class.jpg" alt="Teacher with children sitting at an outdoor class" style={{ objectPosition: '30% center' }} />
            </div>
            <div className="slider__dots" aria-hidden="true"><span><i className="is-active" /><i /><i /><i /></span></div>
          </div>
          <Link to="/documents" className="hero__seal" aria-label="80G tax benefit: see our documents">
            <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="seal-circle" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" /></defs><text fill="currentColor" fontSize="9.4" fontWeight="800" letterSpacing="2.6"><textPath href="#seal-circle">TAX BENEFIT · VERIFIED NGO · TAX BENEFIT · VERIFIED NGO ·</textPath></text></svg>
            <b>80G</b>
          </Link>
          <a href="#monthly" className="hero__chip"><b>Give monthly</b>from ₹500 a month →</a>
        </div>
      </div>
    </section>
  );
}
