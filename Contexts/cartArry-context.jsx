import React, { createElement } from "react";
import { useState } from "react";
import { createContext } from "react";

export const CartArryContext = createContext([]);

export default function CartArryProvier({ children }) {
  const [cartArray, setcartArray] = useState([]);

  return (
    <CartArryContext.Provider value={{ cartArray, setcartArray }}>
      {children}
    </CartArryContext.Provider>
  );
}
