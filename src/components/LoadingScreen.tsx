import React, { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Show for at least 500ms to prevent flash
    const t = setTimeout(() => setShow(false), 500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="loading-screen" aria-label="Loading" role="status">
      <div className="loading-screen-ring" />
      <div className="loading-screen-label">Loading</div>
    </div>
  );
}
