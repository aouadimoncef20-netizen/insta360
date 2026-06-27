import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const specs = [
  { label: 'Video Resolution', value: '8K 30fps / 5.7K 60fps / 4K 100fps' },
  { label: 'Photo Resolution', value: '72MP (11968 × 5992)' },
  { label: 'Stabilization', value: 'FlowState 6.0 + Horizon Lock' },
  { label: 'Waterproof', value: '10m (33ft) without housing' },
  { label: 'Battery', value: '2290mAh — up to 75 min' },
  { label: 'Weight', value: '203g' },
  { label: 'Storage', value: 'microSD up to 1TB' },
  { label: 'Connectivity', value: 'WiFi 6 / Bluetooth 5.2 / USB-C' },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Insta360 X4 — 8K 360° Action Camera</title>
        <meta name="description" content="Learn about the Insta360 X4, the breakthrough 8K 360-degree action camera." />
      </Helmet>

      <main className="about-page">
        <section className="about-hero">
          <div className="container" style={{ maxWidth: 720, margin: '0 auto' }}>
            <h1>The Story Behind<br />Insta360 X4</h1>
            <p>
              From rugged cliffside drops to city streets at midnight — the X4 was engineered
              to capture every angle of your world in breathtaking 8K clarity.
            </p>
          </div>
        </section>

        <section className="about-specs">
          <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
            <span className="section-tag" style={{ marginBottom: 32, display: 'block' }}>Technical Specifications</span>
            <div className="specs-table">
              {specs.map((spec, i) => (
                <div key={i} className="spec-row">
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-back">
          <Link to="/" className="btn-primary">
            Back to Home
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>
        </section>
      </main>
    </>
  );
}
