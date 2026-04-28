import React, { createContext, useContext, useState } from 'react';
import { foods as initialFoods } from '../data/mockData';

const FoodsContext = createContext(null);

export function FoodsProvider({ children }) {
  const [foods, setFoods] = useState(initialFoods);

  const addFood = (item) => {
    const newItem = {
      id: Date.now().toString(),
      title: item.foodName,
      quantity: item.quantity,
      expiry: item.expiryDate,
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop',
    };
    setFoods((prev) => [newItem, ...prev]);
  };

  return (
    <FoodsContext.Provider value={{ foods, addFood }}>
      {children}
    </FoodsContext.Provider>
  );
}

export function useFoods() {
  return useContext(FoodsContext);
}
