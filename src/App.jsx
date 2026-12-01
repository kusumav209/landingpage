import React, { useState } from 'react';

const services = [
  {
    number: '01',
    icon: '✳',
    title: 'Brand identity',
    description: 'A distinct look and feel that gives your brand a voice people remember.',
    tags: ['Strategy', 'Visual identity', 'Guidelines'],
    tone: 'lavender',
  },
  {
    number: '02',
    icon: '◉',
    title: 'Digital experiences',
    description: 'Thoughtful websites and products that make every interaction feel easy.',
    tags: ['Web design', 'Development', 'UX/UI'],
    tone: 'peach',
  },
  {
    number: '03',
    icon: '✦',
    title: 'Creative campaigns',
    description: 'Big ideas and beautiful content that get people talking and taking action.',
    tags: ['Art direction', 'Content', 'Social'],
    tone: 'mint',
  },
];

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="CreativeHub home">
          <span className="brand-mark">c<span>.</span></span><span>creativehub</span>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowIcon diagonal /></a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Independent creative studio · Est. 2018</p>
          <h1>Ideas with<br />a little more <span className="accent-word">feeling<span className="scribble">〰</span></span></h1>
          <p className="hero-text">We build brands and digital experiences for people making a positive difference in the world.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Start a project <ArrowIcon diagonal /></a>
            <a className="text-link" href="#services">Explore our work <ArrowIcon /></a>
          </div>
          <div className="hero-note"><div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span></div><span>Small team. Big-hearted ideas.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract colorful creative shapes" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun"><span>✳</span></div>
          <div className="art-blob blob-purple" /><div className="art-blob blob-yellow" />
          <div className="art-note note-top">good things<br />start here <span>✦</span></div>
          <div className="art-note note-bottom"><span className="note-star">✳</span><span>Made with<br />intention</span></div>
          <div className="art-caption">A little less ordinary.<br />A lot more you.</div>
          <span className="spark spark-one">✦</span><span className="spark spark-two">✳</span><span className="spark spark-three">✧</span>
        </div>
      </div>
      <div className="container hero-bottom"><span>Scroll to explore</span><span className="scroll-line" /><span>01 / 04</span></div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">A few things we’re good at</p><h2>Good work starts<br />with <span className="serif-accent">good questions.</span></h2></div>
          <p className="heading-aside">We bring clarity to the complex, warmth to the ordinary, and a little spark to everything we make.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className={`service-card ${service.tone}`} key={service.number}>
              <div className="card-top"><span className="card-icon" aria-hidden="true">{service.icon}</span><span className="card-number">{service.number} / 03</span></div>
              <h3>{service.title}</h3><p>{service.description}</p>
              <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" className="card-link" aria-label={`Talk to us about ${service.title}`}><ArrowIcon diagonal /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-frame"><div className="frame-circle"><span>c</span></div><div className="frame-sun">✳</div><div className="frame-sticker">Curious<br />by nature <span>↗</span></div><div className="frame-label">Good ideas<br />grow together.</div></div>
          <span className="visual-caption">A little studio with a lot of heart</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Who we are</p>
          <h2>Creative minds.<br /><span className="serif-accent">Kind people.</span></h2>
          <p className="about-lead">We’re a close-knit crew of thinkers, makers and curious humans who believe good design can do good things.</p>
          <p className="about-detail">We started CreativeHub to make the kind of work that feels as good as it looks. No big egos, no one-size-fits-all answers — just thoughtful collaboration and craft that helps good ideas find their people.</p>
          <a className="text-link about-link" href="#contact">A bit more about us <ArrowIcon /></a>
          <div className="stats"><div><strong>06</strong><span>curious humans</span></div><div><strong>42<span>+</span></strong><span>happy collaborations</span></div><div><strong>08</strong><span>years of making</span></div></div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Your next chapter starts here</p>
          <h2>Have a good<br />feeling <span>about this?</span></h2>
          <p>Tell us what you’re dreaming up. We’ll bring the coffee and a few good questions.</p>
          <a className="contact-email" href="mailto:hello@creativehub.studio">hello@creativehub.studio <ArrowIcon diagonal /></a>
          <div className="contact-decoration">✳</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success" role="status"><span>✳</span><h3>Thanks for saying hello!</h3><p>Your message is ready for our team. We’ll be in touch soon.</p><button className="text-link" type="button" onClick={() => setSubmitted(false)}>Send another message <ArrowIcon /></button></div>
          ) : <>
            <p className="form-heading">A little about your project</p>
            <label htmlFor="name">Your name</label><input id="name" name="name" type="text" placeholder="The name your friends call you" required />
            <label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@somewhere.com" required />
            <label htmlFor="project">What are you thinking?</label><textarea id="project" name="project" rows="3" placeholder="A little about the big idea…" required />
            <button className="button button-dark" type="submit">Send your note <ArrowIcon diagonal /></button>
            <p className="form-small">No awkward sales calls. Just a friendly reply.</p>
          </>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">c<span>.</span></span><span>creativehub</span></a>
        <p>Good people, making<br />good things happen.</p>
        <div className="footer-links"><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram">ig</a><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://www.behance.net/" aria-label="Behance">Be</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} CreativeHub Studio</span><span>Made with a little extra care <b>✳</b></span><a href="#home">Back to top ↑</a></div>
    </footer>
  );
}

export default function App() {
  return <><Navbar /><main><Hero /><Services /><About /><Contact /></main><Footer /></>;
}
