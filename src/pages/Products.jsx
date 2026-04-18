import FeaturesSection from '../components/sections/FeaturesSection';

const Products = () => {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: '2rem' }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Products</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>Explore our comprehensive product suite.</p>
      </div>
      {/* Reusing FeaturesSection to show the products as it has all our product cards */}
      <FeaturesSection />
    </main>
  );
};

export default Products;
