import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../Style/Home.css';
import Lightbox from '../components/Lightbox';
import useMousePosition from '../hooks/useMousePosition';

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */

const HERO_SLIDES = [
  { img: '/img/hero-product.jfif', label: 'Product showcase' },
  { img: '/img/hero-action.jfif', label: '8K in action' },
  { img: '/img/img8.jfif', label: 'Ports & connectivity' },
  { img: '/img/insta-gram.jfif', label: 'Instagram ready' },
  { img: '/img/feature-creative.jfif', label: 'Creative mode' },
];

const FEATURES = [
  {
    title: '8K 360° Capture',
    desc: 'Breakthrough 8K 30fps 360-degree video with FlowState stabilization. Every frame is smooth, immersive, and ready to share.',
    img: '/img/hero-action.jfif',
    stat: '8K',
    statLabel: '30fps 360°',
    accent: 'from 64,150,255',
    accentTo: 'from 120,80,255',
  },
  {
    title: 'FlowState 6.0',
    desc: 'Advanced stabilization that keeps your footage silky-smooth — even through the roughest terrain. Horizon Lock keeps the horizon level.',
    img: '/img/img7.jfif',
    stat: '6.0',
    statLabel: 'Stabilization',
    accent: 'from 255,180,50',
    accentTo: 'from 255,100,50',
  },
  {
    title: 'Waterproof to 10m',
    desc: 'Dive deeper without a housing. The X4 is waterproof up to 10 meters, ready for surf, snorkel, and underwater adventures.',
    img: '/img/img6.jfif',
    stat: '10m',
    statLabel: 'Waterproof',
    accent: 'from 0,200,255',
    accentTo: 'from 0,100,255',
  },
  {
    title: 'AI-Powered Editing',
    desc: 'Let AI handle the hard part. Automatic reframing, subject tracking, and highlight reels — cinematic results in seconds.',
    img: '/img/feature-creative.jfif',
    stat: 'AI',
    statLabel: 'Auto Edit',
    accent: 'from 200,100,255',
    accentTo: 'from 100,50,255',
  },
];

const GALLERY_IMAGES = [
  { src: '/img/hero-product.jfif', title: 'Product Design' },
  { src: '/img/insta-gram.jfif', title: 'Instagram Style' },
  { src: '/img/img3.jfif', title: 'Texture & Detail' },
  { src: '/img/hero-action.jfif', title: 'Cinematic 8K' },
  { src: '/img/comparison.jfif', title: 'X4 vs X3 Evolution' },
  { src: '/img/img5.jfif', title: 'Lens Close-up' },
  { src: '/img/feature-creative.jfif', title: 'Creative Control' },
  { src: '/img/img4.jfif', title: 'Front View' },
  { src: '/img/img8.jfif', title: 'Ports & Buttons' },
  { src: '/img/img9.jfif', title: 'Mounting Kit' },
  { src: '/img/x3-creative.jfif', title: 'X3 Legacy' },
  { src: '/img/img2.jfif', title: 'Waterproof Performance' },
];

const SPECS = [
  { label: 'Video', value: '8K 30fps / 5.7K 60fps / 4K 100fps' },
  { label: 'Photo', value: '72MP (11968 × 5992)' },
  { label: 'Stabilization', value: 'FlowState 6.0 + Horizon Lock' },
  { label: 'Waterproof', value: '10m / 33ft' },
  { label: 'Battery', value: '2290mAh — 75 min' },
  { label: 'Weight', value: '203g' },
  { label: 'Storage', value: 'microSD up to 1TB' },
  { label: 'Connectivity', value: 'WiFi 6 / BT 5.2 / USB-C' },
];

const TESTIMONIALS = [
  { text: '"The X4 completely changed how I capture my adventures. The 8K quality is mind-blowing."', author: 'Alex M.', role: 'Professional Filmmaker' },
  { text: '"Waterproof to 10m without a housing? That\'s a game-changer for surf content."', author: 'Sarah K.', role: 'Action Sports Creator' },
  { text: '"The AI editing saves me hours. Reframing 360 footage has never been this fast."', author: 'Jay T.', role: 'Travel Vlogger' },
];

const COLLECTION_SETS = [
  {
    label: 'Angles',
    items: [
      { label: 'Product Hero', img: '/img/hero-product.jfif' },
      { label: 'Front View', img: '/img/img4.jfif' },
      { label: 'With Selfie Stick', img: '/img/img6.jfif' },
    ],
  },
  {
    label: 'Details',
    items: [
      { label: 'Lens Close-up', img: '/img/img5.jfif' },
      { label: 'Ports & Buttons', img: '/img/img8.jfif' },
      { label: 'Mounting Kit', img: '/img/img9.jfif' },
    ],
  },
  {
    label: 'Action',
    items: [
      { label: '8K Cinematic', img: '/img/hero-action.jfif' },
      { label: 'Instagram Ready', img: '/img/insta-gram.jfif' },
      { label: 'Waterproof Test', img: '/img/img2.jfif' },
    ],
  },
  {
    label: 'Compare',
    items: [
      { label: 'X4 vs X3', img: '/img/comparison.jfif' },
      { label: 'X3 Legacy', img: '/img/x3-creative.jfif' },
      { label: 'X3 Body', img: '/img/x3-body.jfif' },
    ],
  },
];

/* ═══════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════ */

function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('revealed');
          obs.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

function useStaggeredReveal(count: number, threshold = 0.12) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const els = refs.current.filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          els.forEach((el, i) => {
            setTimeout(() => el!.classList.add('revealed'), i * 120);
          });
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach(el => obs.observe(el!));
    return () => obs.disconnect();
  }, [count, threshold]);
  return refs;
}

function AnimatedCounter({ value, suffix = '', label }: { value: string; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setHasAnimated(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!hasAnimated) return;
    const num = parseInt(value);
    if (isNaN(num)) { setDisplay(Number(value) || 0); return; }
    const dur = 2000;
    const steps = 80;
    const inc = num / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= num) { setDisplay(num); clearInterval(t); }
      else setDisplay(Math.floor(cur));
    }, dur / steps);
    return () => clearInterval(t);
  }, [hasAnimated, value]);

  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-number">
        <span>{display}</span>
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [collectionIdx, setCollectionIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const heroVisualRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();

  const featuresRefs = useStaggeredReveal(FEATURES.length);
  const galleryRefs = useStaggeredReveal(6);
  const statsRef = useScrollReveal(0.25);
  const specsRef = useScrollReveal();
  const ctaRef = useScrollReveal();
  const testimonialsRef = useScrollReveal(0.3);

  // Hero auto-rotate
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // 3D tilt on hero visual
  useEffect(() => {
    const el = heroVisualRef.current;
    if (!el) return;
    const tilt = 6;
    const rotateX = -mouse.normalizedY * tilt;
    const rotateY = mouse.normalizedX * tilt;
    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, [mouse]);

  // Auto-cycle testimonials
  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx(i => (i + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const openLightbox = useCallback((i: number) => { setLightboxIdx(i); setLightboxOpen(true); }, []);

  const setFeatureRef = (i: number) => (el: HTMLDivElement | null) => { featuresRefs.current[i] = el; };
  const setGalleryRef = (i: number) => (el: HTMLButtonElement | null) => { galleryRefs.current[i] = el; };

  // Auto-reveal collection items on tab switch
  const collectionGridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = collectionGridRef.current;
    if (!el) return;
    const items = el.querySelectorAll('.collection-item');
    items.forEach((item, i) => {
      item.classList.remove('revealed');
      requestAnimationFrame(() => {
        setTimeout(() => item.classList.add('revealed'), i * 100 + 50);
      });
    });
  }, [collectionIdx]);

  return (
    <main>
      {/* ═══════ HERO ═══════ */}
      <section id="hero" className="hero">
        <div className="hero-bg">
          <div className="hero-bg-grad" />
          <div className="hero-bg-orb" />
          <div className="hero-bg-orb-2" />
          <div className="hero-bg-orb-3" />
          <div className="hero-bg-noise" />
        </div>

        <div className="hero-inner">
          <div className="hero-content-wrap">
            <div className="hero-chip">
              <span className="hero-chip-dot" />
              NEW RELEASE — 2024
            </div>
            <h1 className="hero-title">
              <span className="hero-title-line">Insta360</span>
              <span className="hero-title-line hero-title-line--gradient">X4</span>
            </h1>
            <p className="hero-desc">
              FlowState stabilization, AI-powered editing, and rugged waterproof design —
              all packed into a camera that goes wherever you do.
            </p>
            <div className="hero-actions">
              <a href="#features" className="btn-primary">
                Explore X4
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="7 13 12 18 17 13" /><line x1="12" y1="6" x2="12" y2="18" /></svg>
              </a>
              <a href="#gallery" className="btn-secondary">View Gallery</a>
            </div>
            <div className="hero-indicators">
              {HERO_SLIDES.map((_, i) => (
                <button key={i} className={`hero-dot${i === heroIdx ? ' hero-dot--active' : ''}`} onClick={() => setHeroIdx(i)} aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Product showcase">
            <div className="hero-visual-inner" ref={heroVisualRef}>
              <div className="hero-visual-ring" />
              {HERO_SLIDES.map((s, i) => (
                <div key={i} className={`hero-slide${i === heroIdx ? ' hero-slide--active' : ''}`}>
                  <img src={s.img} alt={s.label} loading={i === 0 ? 'eager' : 'lazy'} />
                  <div className="hero-slide-shine" />
                </div>
              ))}
              <div className="hero-visual-glow" />
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Discover</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section id="features" className="features">
        <div className="container">
          <header className="section-head">
            <span className="section-tag">Features</span>
            <h2 className="section-title">Engineered for <em>extremes</em></h2>
            <p className="section-desc">Every detail of X4 was built to capture your most intense moments with cinematic quality.</p>
          </header>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <article key={i} className="feature-card" ref={setFeatureRef(i)}
                style={{ '--accent-from': f.accent, '--accent-to': f.accentTo } as React.CSSProperties}>
                <div className="feature-img-wrap">
                  <img src={f.img} alt={f.title} loading="lazy" />
                  <div className="feature-stat">
                    <span className="feature-stat-value">{f.stat}</span>
                    <span className="feature-stat-label">{f.statLabel}</span>
                  </div>
                </div>
                <div className="feature-body">
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ PARALLAX ═══════ */}
      <section className="parallax" style={{ backgroundImage: `url('/img/img8.jfif')` }} aria-label="Scenic highlight">
        <div className="parallax-overlay" />
        <div className="parallax-content">
          <span className="parallax-tag">INSTA360 X4</span>
          <h2 className="parallax-title">8K 360°</h2>
          <p className="parallax-sub">Capture every angle. Relive every moment.</p>
        </div>
      </section>

      {/* ═══════ GALLERY ═══════ */}
      <section id="gallery" className="gallery">
        <div className="container">
          <header className="section-head">
            <span className="section-tag">Gallery</span>
            <h2 className="section-title">See what X4 <em>sees</em></h2>
          </header>

          <div className="gallery-grid">
            {GALLERY_IMAGES.slice(0, 6).map((img, i) => (
              <button key={i} className="gallery-card" ref={setGalleryRef(i)} onClick={() => openLightbox(i)} aria-label={img.title}>
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="gallery-card-overlay">
                  <span className="gallery-card-title">{img.title}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="gallery-cta">
            <button className="btn-secondary" onClick={() => openLightbox(0)}>
              View Full Gallery
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className="stats" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            <AnimatedCounter value="72" suffix="MP" label="Photo Resolution" />
            <AnimatedCounter value="8" suffix="K" label="Max Video" />
            <AnimatedCounter value="10" suffix="m" label="Waterproof" />
            <AnimatedCounter value="203" suffix="g" label="Weight" />
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="testimonials" ref={testimonialsRef}>
        <div className="container">
          <header className="section-head">
            <span className="section-tag">Social Proof</span>
            <h2 className="section-title">Trusted by <em>creators</em></h2>
          </header>
          <div className="testimonials-track">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={`testimonial-card${i === testimonialIdx ? ' testimonial-card--active' : ''}`}>
                <blockquote>{t.text}</blockquote>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.author.charAt(0)}</div>
                  <div>
                    <div className="testimonial-name">{t.author}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testimonial-dots">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} className={`testimonial-dot${i === testimonialIdx ? ' is-active' : ''}`} onClick={() => setTestimonialIdx(i)} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SPECS ═══════ */}
      <section id="specs" className="specs" ref={specsRef}>
        <div className="container">
          <header className="section-head">
            <span className="section-tag">Technical Details</span>
            <h2 className="section-title">Built for <em>performance</em></h2>
          </header>

          <div className="specs-table">
            {SPECS.map((s, i) => (
              <div key={i} className="spec-row">
                <span className="spec-label">{s.label}</span>
                <span className="spec-value">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ COLLECTION ═══════ */}
      <section id="collection" className="collection">
        <div className="container">
          <div className="collection-head">
            <div>
              <span className="section-tag">Collection</span>
              <h2 className="section-title"><em>{COLLECTION_SETS[collectionIdx].label}</em></h2>
            </div>
            <div className="collection-nav">
              {COLLECTION_SETS.map((s, i) => (
                <button
                  key={i}
                  className={`collection-nav-btn${i === collectionIdx ? ' is-active' : ''}`}
                  onClick={() => setCollectionIdx(i)}
                  aria-label={s.label}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>

          <div className="collection-grid" key={collectionIdx} ref={collectionGridRef}>
            {COLLECTION_SETS[collectionIdx].items.map((item, i) => (
              <div key={i} className="collection-item" onClick={() => {
                const imgIdx = GALLERY_IMAGES.findIndex(g => g.src === item.img);
                if (imgIdx >= 0) openLightbox(imgIdx);
              }}>
                <div className="collection-item-img">
                  <img src={item.img} alt={item.label} loading="lazy" />
                </div>
                <span className="collection-item-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section id="cta" className="cta" ref={ctaRef}>
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <span className="cta-tag">Ready to Elevate?</span>
              <h2 className="cta-title">Own the moment in <em>absolute clarity</em>.</h2>
              <p className="cta-desc">Experience the world in 8K 360°. Order your Insta360 X4 today.</p>
              <div className="cta-actions">
                <a href="https://www.insta360.com/product/insta360-x4" target="_blank" rel="noreferrer" className="btn-primary">
                  Buy Now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </a>
                <a href="/about" className="btn-secondary">Learn More</a>
              </div>
            </div>
            <div className="cta-visual">
              <img src="/img/hero-product.jfif" alt="Insta360 X4" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">◈ INSTA360 X4</span>
            <span className="footer-copy">© {new Date().getFullYear()} Insta360. All rights reserved.</span>
          </div>
          <div className="footer-links">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link">Instagram</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-link">YouTube</a>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      <Lightbox images={GALLERY_IMAGES} initialIndex={lightboxIdx} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} />
    </main>
  );
}
