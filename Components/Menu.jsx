import React, { useContext, useState, useEffect } from "react";
import AddtoCart from "./AddtoCart";

const Menu = ({ item, index, cart, setNewData }) => {
  const { price, category, name, image } = item;
  const [count, setCount] = useState(0);

  const addedToCart = item.addedToCart;

  useEffect(() => {
    setNewData((data) =>
      data.map((item) =>
        item.name === name
          ? {
              ...item,
              quantity: count,
              orderTotal: count * price,
              addedToCart: addedToCart,
            }
          : item
      )
    );
  }, [count, name, setNewData]);

  return (
    <>
      <div className="w-50 h-50 mb-20" id={index}>
        <div className="">
          <img src={image.desktop} className="h-full rounded-xl" />
          <div className="absolute translate-x-7.5 -translate-y-5 ">
            <AddtoCart
              name={name}
              price={price}
              index={index}
              count={count}
              setCount={setCount}
            />
          </div>
        </div>
        <div className="mt-3 gap-0.5">
          <h6 className="text-xs text-[#C2B6B0]">{category}</h6>
          <h4 className="text-sm text-[#2D201D]">{name}</h4>
          <h1 className="font-bold text-[#B66B54]"> ${price.toFixed(2)}</h1>
        </div>
      </div>
    </>
  );
};

export default Menu;
