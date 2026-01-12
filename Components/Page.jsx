import React, { useContext } from "react";
import Checkout from "./Checkout";
import Menu from "./Menu";
import data from "../data.json";

import { useState, useEffect } from "react";
import { CartArryContext } from "../Contexts/cartArry-context";
import { CartAmountContext } from "../Contexts/totalCartAmout-context";

const Page = () => {
  const [newData, setNewData] = useState(data);

  const [cart, setCart] = useState([{}]);

  const { cartArray, setcartArray } = useContext(CartArryContext);

  const { DecreaseCartAmount } = useContext(CartAmountContext);

  useEffect(() => {
    const updatedCart = newData.filter((item) => item.quantity > 0);
    setcartArray(updatedCart);
  }, [newData, setcartArray]);

  console.log(newData);

  const toggleItem = (name) =>
    setNewData((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, quantity: 0, addedToCart: false } : item
      )
    );

  return (
    <div className="bg-[#FCF8F5] p-20">
      <div className="flex justify-between">
        <h1 className="font-bold text-2xl text-[#28110B]">Desserts</h1>
        <div>
          <Checkout cart={cart} toggleItem={toggleItem} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6  w-3/4">
        {newData.map((item, index) => (
          <Menu
            setNewData={setNewData}
            key={index}
            item={item}
            index={index}
            cart={cart}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;
