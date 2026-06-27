import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | Insta360 X4</title>
      </Helmet>

      <main className="not-found">
        <h1>404</h1>
        <p>This page took a different angle. Let's get you back on track.</p>
        <Link to="/" className="btn-primary">
          Back to Home
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </Link>
      </main>
    </>
  );
}
