import { useCallback, useEffect, useState } from 'react';
import useCarousel from '../../hooks/useCarousel';
import './Carousel.css';

const Carousel = ({ children, showArrows = true, itemsPerView: itemsPerViewConfig }) => {
  const [itemsPerView, setItemsPerView] = useState(3);

  const updateItemsPerView = useCallback(() => {
    const width = window.innerWidth;
    if (width < 640) {
      setItemsPerView(itemsPerViewConfig?.mobile || 1);
    } else if (width < 1024) {
      setItemsPerView(itemsPerViewConfig?.tablet || 2);
    } else {
      setItemsPerView(itemsPerViewConfig?.desktop || 3);
    }
  }, [itemsPerViewConfig]);

  useEffect(() => {
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, [updateItemsPerView]);

  const totalItems = Array.isArray(children) ? children.length : 1;

  const {
    currentIndex,
    goToNext,
    goToPrev,
    canGoNext,
    canGoPrev,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  } = useCarousel(totalItems, itemsPerView);

  const trackStyle = {
    transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
    transition: 'transform 300ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  };

  const itemStyle = {
    flex: `0 0 ${100 / itemsPerView}%`,
    maxWidth: `${100 / itemsPerView}%`,
  };

  return (
    <div className="carousel" role="region" aria-label="Product carousel">
      <div
        className="carousel__viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="carousel__track" style={trackStyle}>
          {Array.isArray(children) ? (
            children.map((child, index) => (
              <div
                className="carousel__item"
                style={itemStyle}
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${totalItems}`}
              >
                {child}
              </div>
            ))
          ) : (
            <div className="carousel__item" style={itemStyle}>
              {children}
            </div>
          )}
        </div>
      </div>

      {showArrows && totalItems > itemsPerView && (
        <div className="carousel__controls">
          <button
            className={`carousel__arrow carousel__arrow--prev ${!canGoPrev ? 'carousel__arrow--disabled' : ''}`}
            onClick={goToPrev}
            disabled={!canGoPrev}
            aria-label="Previous slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button
            className={`carousel__arrow carousel__arrow--next ${!canGoNext ? 'carousel__arrow--disabled' : ''}`}
            onClick={goToNext}
            disabled={!canGoNext}
            aria-label="Next slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
