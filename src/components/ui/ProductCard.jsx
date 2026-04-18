import './ProductCard.css';

const ProductCard = ({ title, description, image, imageAlt }) => {
  return (
    <article className="product-card">
      <div className="product-card__header">
        <h3 className="product-card__title">{title}</h3>
      </div>
      <div className="product-card__image-wrapper">
        <img
          src={image}
          alt={imageAlt}
          className="product-card__image"
          loading="lazy"
        />
      </div>
    </article>
  );
};

export default ProductCard;
