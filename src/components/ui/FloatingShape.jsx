import './FloatingShape.css';

const FloatingShape = ({ type, color, position, size, rotation = 0 }) => {
  const style = {
    width: `${size}px`,
    height: type === 'circle' ? `${size}px` : `${size * 0.65}px`,
    backgroundColor: color,
    transform: `rotate(${rotation}deg)`,
  };

  return (
    <div
      className={`floating-shape floating-shape--${position} floating-shape--${type}`}
      style={style}
      aria-hidden="true"
    />
  );
};

export default FloatingShape;
