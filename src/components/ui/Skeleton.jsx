import './Skeleton.css';

const Skeleton = ({ variant = 'text', width, height, borderRadius, className = '' }) => {
  const style = {};
  if (width) style.width = width;
  if (height) style.height = height;
  if (borderRadius) style.borderRadius = borderRadius;

  return (
    <div
      className={`skeleton skeleton--${variant} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
};

/* Pre-built skeleton layouts */
export const HeroSkeleton = () => (
  <div className="skeleton-hero">
    <div className="skeleton-hero__content">
      <Skeleton variant="text" width="70%" height="56px" className="skeleton-hero__headline" />
      <Skeleton variant="text" width="55%" height="56px" className="skeleton-hero__headline-2" />
      <div className="skeleton-hero__sub">
        <Skeleton variant="text" width="80%" height="18px" />
        <Skeleton variant="text" width="65%" height="18px" />
      </div>
      <Skeleton variant="rectangular" width="160px" height="50px" borderRadius="9999px" />
    </div>
  </div>
);

export const FeaturesSkeleton = () => (
  <div className="skeleton-features">
    <div className="skeleton-features__header">
      <Skeleton variant="text" width="60%" height="40px" />
      <Skeleton variant="text" width="45%" height="40px" />
      <div className="skeleton-features__sub">
        <Skeleton variant="text" width="75%" height="16px" />
        <Skeleton variant="text" width="55%" height="16px" />
      </div>
      <Skeleton variant="rectangular" width="80px" height="4px" borderRadius="2px" className="skeleton-features__divider" />
    </div>
    <div className="skeleton-features__cards">
      {[1, 2, 3].map((i) => (
        <div className="skeleton-features__card" key={i}>
          <Skeleton variant="text" width="60%" height="24px" />
          <Skeleton variant="rectangular" width="100%" height="0" borderRadius="16px" className="skeleton-features__card-img" />
        </div>
      ))}
    </div>
  </div>
);

export const NavSkeleton = () => (
  <div className="skeleton-nav">
    <Skeleton variant="text" width="120px" height="28px" />
    <div className="skeleton-nav__links">
      <Skeleton variant="text" width="70px" height="16px" />
      <Skeleton variant="text" width="70px" height="16px" />
    </div>
    <Skeleton variant="rectangular" width="110px" height="40px" borderRadius="9999px" />
  </div>
);

export default Skeleton;
