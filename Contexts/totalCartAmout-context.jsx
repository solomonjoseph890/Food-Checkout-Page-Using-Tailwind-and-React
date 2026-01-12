import React, { Children, createElement } from "react";
import { useState, createContext } from "react";

export const CartAmountContext = createContext(null);

export default function CartAmountProvider({ children }) {
  const [cartAmount, setCartAmount] = useState(0);

  const IncreaseCartAmount = () => {
    setCartAmount((prev) => prev + 1);
  };
  const DecreaseCartAmount = () => {
    setCartAmount((prev) => prev - 1);
  };

  return (
    <CartAmountContext.Provider
      value={{ cartAmount, IncreaseCartAmount, DecreaseCartAmount }}
    >
      {children}
    </CartAmountContext.Provider>
  );
}
