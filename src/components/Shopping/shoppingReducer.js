export const shoppingReducer = (state, action) => {
    switch(action.type) {
      case 'ADD_TO_BASKET':
        const newItem = {
          id: action.payload.id,
          title: action.payload.title || 'Product',
          image: action.payload.image || 'https://via.placeholder.com/200',
          price: Number(action.payload.price) || 0,
          rating: Math.max(0, Math.min(5, Math.floor(Number(action.payload.rating || 0))))
        };
        return {
          ...state,
          basket: [...state.basket, newItem]
        };
  
      case 'REMOVE_FROM_BASKET':
        const index = state.basket.findIndex(item => item.id === action.payload.id);
        if (index >= 0) {
          const newBasket = [...state.basket];
          newBasket.splice(index, 1);
          return { ...state, basket: newBasket };
        }
        return state;
  
      case 'EMPTY_BASKET':
        return { ...state, basket: [] };
  
      case 'SET_USER':
        return { ...state, user: action.payload };
  
      default:
        return state;
    }
  };