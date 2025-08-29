import React, { useContext } from 'react';
import './Product.css';
import ShoppingContext from './Shopping/shoppingContext';

const Product = ({ id, title, image, price, rating }) => {
  const { addToBasket } = useContext(ShoppingContext) || {};

  // SAFE RATING HANDLING
  const safeRating = Math.max(0, Math.min(5, Math.floor(Number(rating) || 0)));

  const handleAddToBasket = () => {
    if (addToBasket) {
      addToBasket({
        id: id,
        title: title || 'Untitled Product',
        image: image || 'https://via.placeholder.com/200',
        price: Number(price) || 0,
        rating: safeRating
      });
    }
  };

  return (
    <div className="product">
      <div className="product_info">
        <p>{title || 'Untitled Product'}</p>
        <p className="product_price">
          <small>$</small>
          <strong>{(Number(price) || 0).toFixed(2)}</strong>
        </p>
        <div className="product_rating">
          {Array.from({ length: safeRating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
      </div>

      <img 
        src={image || 'https://via.placeholder.com/200'} 
        alt={title || 'Product image'} 
      />

      <button 
        className="product_button" 
        onClick={handleAddToBasket}
      >
        Add to Basket
      </button>
    </div>
  );
};

export default Product;