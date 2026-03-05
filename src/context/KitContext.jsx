import React, { createContext, useContext, useState } from 'react';

const KitContext = createContext(null);

export function KitProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProductName, setQuoteProductName] = useState('');

  const addItem = (item) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const clearKit = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const openQuote = (productName) => {
    setQuoteProductName(productName || '');
    setIsQuoteOpen(true);
  };

  const closeQuote = () => {
    setIsQuoteOpen(false);
    setQuoteProductName('');
  };

  return (
    <KitContext.Provider value={{ items, addItem, removeItem, updateQty, clearKit, totalItems, totalPrice, isQuoteOpen, quoteProductName, openQuote, closeQuote }}>
      {children}
    </KitContext.Provider>
  );
}

export function useKit() {
  const ctx = useContext(KitContext);
  if (!ctx) throw new Error('useKit must be used within KitProvider');
  return ctx;
}
