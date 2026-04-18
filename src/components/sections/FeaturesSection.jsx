import { useCallback } from 'react';
import useContent from '../../hooks/useContent';
import { fetchFeaturesContent } from '../../services/api';
import ProductCard from '../ui/ProductCard';
import Carousel from '../ui/Carousel';
import FloatingShape from '../ui/FloatingShape';
import { FeaturesSkeleton } from '../ui/Skeleton';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const fetchFeatures = useCallback(() => fetchFeaturesContent(), []);
  const { data, loading, error, retry } = useContent(fetchFeatures);

  if (loading) {
    return (
      <section className="features" id="products">
        <div className="container">
          <FeaturesSkeleton />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="features" id="products">
        <div className="container">
          <div className="error-state">
            <div className="error-state__icon">!</div>
            <p className="error-state__message">{error}</p>
            <button className="error-state__retry-btn" onClick={retry}>
              Try again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="features fade-in" id="products" aria-labelledby="features-title">
      <div className="container features__container">
        {/* Decorative shapes */}
        <FloatingShape
          type="rectangle"
          color={`var(--color-decorative-purple)`}
          position="features-left"
          size={40}
          rotation={45}
        />
        <FloatingShape
          type="rectangle"
          color={`var(--color-decorative-coral)`}
          position="features-right"
          size={36}
          rotation={-15}
        />

        {/* Section Header */}
        <header className="features__header">
          <h2 className="features__title" id="features-title">
            {data.title}
            <span className="features__title-brand">{data.titleBrand}</span>
            {data.titleMiddle}
            <br />
            <span className="features__title-accent">{data.titleAccent}</span>
          </h2>
          <p className="features__subtitle">{data.subtitle}</p>
          <div className="features__divider" aria-hidden="true"></div>
        </header>

        {/* Product Carousel */}
        <div className="features__products">
          <Carousel
            showArrows={data.carousel.showArrows}
            itemsPerView={data.carousel.itemsPerView}
          >
            {data.products.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                description={product.description}
                image={product.image}
                imageAlt={product.imageAlt}
              />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
