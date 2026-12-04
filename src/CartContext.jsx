import { createContext, useContext, useEffect, useState } from 'react';
import { unitPrice } from './data.js';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const STORAGE = 'solterra-cart-v2';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(items));
  }, [items]);

  // opts: { size, grind, sub: {name, discount} | null, qty }
  const add = (p, opts = {}) => {
    const { size = '250g', grind = 'Nguyên hạt', sub = null, qty = 1 } = opts;
    const isCoffee = p.kind === 'coffee';
    const variant = isCoffee ? [size, grind, sub ? sub.name : 'Mua một lần'].join(' · ') : '';
    const key = `${p.id}|${variant}`;
    const price = unitPrice(p, size, sub);
    setItems((cur) => {
      const found = cur.find((i) => i.key === key);
      if (found) return cur.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...cur, { key, product: p, name: p.name, slug: p.slug, variant, price, qty }];
    });
  };
  const setQty = (key, qty) =>
    setItems((cur) => cur.flatMap((i) => (i.key === key ? (qty > 0 ? [{ ...i, qty }] : []) : [i])));
  const clear = () => setItems([]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = Math.round(items.reduce((n, i) => n + i.qty * i.price, 0) * 100) / 100;

  return (
    <CartContext.Provider value={{ items, add, setQty, clear, count, total }}>
      {children}
    </CartContext.Provider>
  );
}
