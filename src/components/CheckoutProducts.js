import React, { useContext } from 'react';
import ShoppingContext from './Shopping/shoppingContext';
import './CheckoutProducts.css';

const CheckoutProducts = ({ id, image, title, price, rating }) => {
  const { removeFromBasket } = useContext(ShoppingContext) || {};

  // Safely handle all props
  const safeRating = Math.max(0, Math.min(5, Math.floor(Number(rating || 0))));
  const safeTitle = title || 'Product';
  const safeImage = image || 'https://via.placeholder.com/200';
  const safePrice = typeof price === 'number' ? price.toFixed(2) : '0.00';

  return (
    <div className='checkout_products'>
      <img 
        className='checkout_product_image' 
        src={safeImage} 
        alt={safeTitle}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/200';
        }}
      />
      <div className='checkout_product_info'>
        <p className='checkout_product_title'>{safeTitle}</p>
        <div className='checkout_product_rating'>
          {Array(safeRating).fill().map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
        <p className='checkout_product_price'>
          <small>$</small>
          <strong>{safePrice}</strong>
        </p>
        <button 
          onClick={() => removeFromBasket?.({ id })}
          className="checkout_remove_button"
        >
          Remove from Basket
        </button>
      </div>
    </div>
  );
};

export default CheckoutProducts;