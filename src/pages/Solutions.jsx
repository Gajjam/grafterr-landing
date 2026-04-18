import React from 'react';

const Solutions = () => {
  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Our Solutions</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Tailored technology solutions designed for restaurants and hospitality businesses of all sizes.
        </p>
      </div>
    </main>
  );
};

export default Solutions;
