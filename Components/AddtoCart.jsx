import React, { useContext, useState } from "react";
import cartIcon from "../src/Images/icon-add-to-cart.svg";
import increment from "../src/Images/icon-increment-quantity.svg";
import decrement from "../src/Images/icon-decrement-quantity.svg";
import { CartAmountContext } from "../Contexts/totalCartAmout-context";

const AddtoCart = ({ name, price, index, cart, count, setCount }) => {
  const { IncreaseCartAmount } = useContext(CartAmountContext);

  const addedToCart = count > 0;

  const HandleItem = () => {
    setCount(1);
  };

  const IncreaseCount = () => {
    setCount((prev) => Math.min(prev + 1, 10));
  };

  const DecreaseCount = () => {
    setCount((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div
      onClick={() => {
        if (!addedToCart) {
          HandleItem();
          IncreaseCartAmount();
        }
      }}
      className={`${
        addedToCart === false ? "cursor-pointer" : "cursor-default"
      } flex justify-around border bg-[#FEFFFF] w-36 h-8 items-center rounded-xl border-[#B0A5A2]`}
    >
      {addedToCart === false ? (
        <>
          <img src={cartIcon} alt="cart" />
          <p className="font-bold text-xs">Add to Cart</p>
        </>
      ) : (
        <div className="flex justify-around bg-[#C83B0E] w-36 h-8 items-center rounded-xl">
          <button
            className="cursor-pointer p-0.5"
            onClick={(e) => {
              e.stopPropagation();
              DecreaseCount();
            }}
            disabled={count === 0}
          >
            <img src={decrement} />
          </button>

          <span className="text-white text-sm font-bold">{count}</span>

          <button
            className="cursor-pointer p-0.5"
            onClick={(e) => {
              e.stopPropagation();
              IncreaseCount();
            }}
            disabled={count === 10}
          >
            <img src={increment} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AddtoCart;
