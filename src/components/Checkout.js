import './Checkout.css';
import React, { useContext } from 'react';
import ShoppingContext from './Shopping/shoppingContext';
import CheckoutProducts from './CheckoutProducts';
import Subtotal from './Subtotal';

const Checkout = () => {
  const shoppingContext = useContext(ShoppingContext);
  const { basket = [], user = null } = shoppingContext || {};

  console.log('Basket:', basket);

  return (
    <div className="checkout">
      <div className="checkout_left">
        <img
          className="checkout_ad"
          src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"
          alt="Checkout Ad"
        />
        <div>
          <h3>Hello, {user?.email || 'Guest'}</h3>
          <h2 className="checkout_title">Your Shopping Basket</h2>
          {basket.length > 0 ? (
            basket.map((item, index) => (
              <CheckoutProducts
                key={item.id || index}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
                hideButton={false}
              />
            ))
          ) : (
            <p>Your basket is empty.</p>
          )}
        </div>
      </div>
      <div className="checkout_right">
        <Subtotal />
      </div>
    </div>
  );
};

export default Checkout;