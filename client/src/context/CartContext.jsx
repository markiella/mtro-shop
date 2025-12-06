import React, { createContext, useEffect, useMemo, useState } from 'react';
import { getJson, removeKey, setJson } from '../lib/storage.js';
import useNotification from '../hooks/useNotification.js';

const STORAGE_KEY = 'mtro_cart';

export const CartContext = createContext(null);

function computeTotals(items) {
  return items.reduce(
    (acc, item) => {
      const lineTotal = item.price * item.qty;
      acc.totalItems += item.qty;
      acc.totalPrice += lineTotal;
      return acc;
    },
    { totalItems: 0, totalPrice: 0 }
  );
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const { notify } = useNotification();

  useEffect(() => {
    const saved = getJson(STORAGE_KEY);
    if (Array.isArray(saved)) {
      setItems(saved);
    }
  }, []);

  useEffect(() => {
    setJson(STORAGE_KEY, items);
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product._id);
      if (existing) {
        return prev.map((i) =>
          i.id === product._id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: product._id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images?.[0]?.url,
          qty,
        },
      ];
    });
    notify(`Added ${product.name} to cart.`, 'success');
  };

  const updateQty = (id, qty) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    notify('Removed item from cart.', 'info');
  };

  const clearCart = () => {
    setItems([]);
    removeKey(STORAGE_KEY);
  };

  const totals = useMemo(() => computeTotals(items), [items]);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQty, removeItem, clearCart, ...totals }}
    >
      {children}
    </CartContext.Provider>
  );
}
