import React from 'react';
import { Product } from '../types/models';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const outOfStock = product.stock <= 0;

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-img" />
      <div className="product-info">
        <span className="badge">{product.category}</span>
        <h4>{product.name}</h4>
       <p>₹{product.price} / {product.unit}</p>
<small>{outOfStock ? 'Currently unavailable' : `${product.stock} in stock`}</small>
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => onAddToCart(product)}
        >
          {outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};