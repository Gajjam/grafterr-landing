import { useCallback } from 'react';
import useContent from '../../hooks/useContent';
import { fetchHeroContent } from '../../services/api';
import GradientText from '../ui/GradientText';
import GradientButton from '../ui/GradientButton';
import FloatingShape from '../ui/FloatingShape';
import { HeroSkeleton } from '../ui/Skeleton';
import './HeroSection.css';

const HeroSection = () => {
  const fetchHero = useCallback(() => fetchHeroContent(), []);
  const { data, loading, error, retry } = useContent(fetchHero);

  if (loading) {
    return (
      <section className="hero" id="hero">
        <div className="container">
          <HeroSkeleton />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="hero" id="hero">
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
    <section className="hero fade-in" id="hero" aria-labelledby="hero-headline">
      <div className="container hero__container">
        {/* Decorative Shapes */}
        {data.decorativeShapes?.map((shape, index) => (
          <FloatingShape
            key={index}
            type={shape.type}
            color={shape.color}
            position={shape.position}
            size={shape.size}
            rotation={shape.rotation}
          />
        ))}

        <div className="hero__content">
          <h1 className="hero__headline" id="hero-headline">
            {data.headlinePrefix}{' '}
            <br />
            <GradientText className="hero__headline-gradient">
              {data.headlineGradient}
            </GradientText>
          </h1>

          <p className="hero__subheadline">
            Explore our <strong>success stories</strong> to see how businesses like yours
            have transformed with Grafterr's technology.
          </p>

          <div className="hero__cta">
            <GradientButton href={data.cta.href} className="hero__cta-btn">
              {data.cta.label}
            </GradientButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
