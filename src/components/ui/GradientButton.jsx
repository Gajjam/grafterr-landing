import { Link } from 'react-router-dom';
import './GradientButton.css';

const GradientButton = ({ children, href = '#', onClick, className = '' }) => {
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <Link
      to={href}
      className={`gradient-button ${className}`}
      onClick={handleClick}
      role="button"
    >
      <span className="gradient-button__text">{children}</span>
      <span className="gradient-button__shine" aria-hidden="true" />
    </Link>
  );
};

export default GradientButton;
