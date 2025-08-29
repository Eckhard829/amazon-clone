import { useReducer } from 'react';
import ShoppingContext from './shoppingContext';
import { shoppingReducer } from './shoppingReducer';

export const ShoppingState = ({ children }) => {
  const initialState = { 
    basket: [],
    user: null
  };

  const [state, dispatch] = useReducer(shoppingReducer, initialState);

  // Get total with proper formatting
  const getBasketTotal = () => {
    return state.basket.reduce((total, item) => total + (Number(item.price) || 0), 0);
  };

  // Clear basket function
  const clearBasket = () => {
    dispatch({ type: 'EMPTY_BASKET' });
  };

  // Public API
  const value = {
    basket: state.basket,
    user: state.user,
    getBasketTotal,
    addToBasket: (item) => dispatch({ type: 'ADD_TO_BASKET', payload: item }),
    removeFromBasket: (item) => dispatch({ type: 'REMOVE_FROM_BASKET', payload: item }),
    emptyBasket: () => dispatch({ type: 'EMPTY_BASKET' }),
    clearBasket, // Add this for Payment.js
    setUser: (user) => dispatch({ type: 'SET_USER', payload: user })
  };

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
};