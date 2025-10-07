import React from 'react';
import '../styles/ProductCard.css';

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  year?: number;
  brand?: string;
  onAddToCart?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  name, 
  price, 
  image, 
  year = 2024, 
  brand = 'NIKE',
  onAddToCart 
}) => {
  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart();
    }
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-img" />
      <div className="product-info">
        <h4 className="product-title">{name}</h4>
        <p className="product-year">{year}</p>
        <p className="product-brand">{brand}</p>
        <p className="product-price">${price.toFixed(2)}</p>
        <button className="product-add" onClick={handleAddClick}>
          +
        </button>
      </div>
    </div>
  );
};

export default ProductCard;