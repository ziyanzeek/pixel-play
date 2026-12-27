import { createContext, useContext, useMemo, useState } from 'react';
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const addToCart = (game) => setCart(current => {
    const existing = current.find(item => item.id === game.id);
    return existing ? current.map(item => item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...game, quantity: 1 }];
  });
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id));
  const changeQuantity = (id, amount) => setCart(current => current.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  const value = useMemo(() => ({ cart, addToCart, removeFromCart, changeQuantity, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [cart]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
