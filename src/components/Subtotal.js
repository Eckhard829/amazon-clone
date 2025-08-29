import React, { useContext } from 'react';
import ShoppingContext from './Shopping/shoppingContext';
import './Subtotal.css';
import {useHistory} from 'react-router-dom'

const Subtotal = () => {
  const history = useHistory();
  const { basket, getBasketTotal } = useContext(ShoppingContext) || {};
  const basketTotal = getBasketTotal?.() || 0;

  // Format as currency with dollar sign
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="subtotal">
      <p>
        Subtotal ({basket?.length || 0} items): 
        <strong> {formatCurrency(basketTotal)}</strong>
      </p>
      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>

      <button onClick={e => history.push("/payment")}>Proceed to Checkout</button>
    </div>
  );
};

export default Subtotal;