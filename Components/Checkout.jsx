import React from "react";
import emptyCartIcon from "../src/Images/illustration-empty-cart.svg";
import { CartAmountContext } from "../Contexts/totalCartAmout-context";
import { useContext, useState } from "react";
import tree from "../src/Images/icon-carbon-neutral.svg";
import OrderConfirmation from "./orderConfirmation";
import { CartArryContext } from "../Contexts/cartArry-context";

import removeButton from "../src/Images/icon-remove-item.svg";

const Checkout = ({ cart, toggleItem }) => {
  const { cartAmount, DecreaseCartAmount } = useContext(CartAmountContext);
  const { cartArray, setcartArray } = useContext(CartArryContext);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const totalOrderAmount = cartArray.reduce(
    (sum, item) => sum + item.orderTotal,
    0
  );

  console.log(totalOrderAmount);

  return (
    <>
      {cartAmount <= 0 ? (
        <div className="rounded-xl w-75 min-h-12 bg-[#FFFFFF] py-5 px-5 ">
          <div>
            <h1 className="font-bold text-2xl text-[#BA3F1C]">
              Your Cart ({cartAmount})
            </h1>
          </div>

          <div className="grid place-content-center">
            <img src={emptyCartIcon} />
          </div>
          <p className="text-[#968882] text-xs font-bold grid place-content-center">
            Your added items will be added here!
          </p>
        </div>
      ) : (
        <div className="rounded-xl w-75 min-h-12 bg-[#FFFFFF] py-5 px-5 ">
          <div>
            <h1 className="font-bold text-2xl text-[#BA3F1C]">
              Your Cart ({cartAmount})
            </h1>
          </div>
          <div>
            {cartArray.map((item, index) => (
              <div
                key={index}
                className="flex justify-between py-2 border-b border-gray-400 items-center"
              >
                <div>
                  <p className="text-xs text-[#ADA7A6] mb-2">{item.name}</p>
                  <div className="flex gap-2 text-xs ">
                    <p className="font-bold text-[#B43B1B] mr-2">
                      {item.quantity}x
                    </p>
                    <p className="text-[#A89F9F]">@ ${item.price.toFixed(2)}</p>
                    <p className="font-bold text-[#8E7F7B]">
                      ${(item.quantity * item.price).toFixed(2)}
                    </p>
                  </div>
                </div>
                <div>
                  <div
                    className="cursor-pointer rounded-full border-[#BEBAB8] border p-0.5 hover:border-black hover:scale-130"
                    onClick={() => {
                      DecreaseCartAmount();
                      toggleItem(item.name);
                    }}
                  >
                    <img src={removeButton} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <div className="flex justify-between items-center">
              <p className="text-sm italic text-[#21110D]">Order Total</p>
              <p className="text-2xl font-bold text-[#21110D]">
                ${totalOrderAmount.toFixed(2)}
              </p>
            </div>

            <div className=" flex flex-col gap-2 mt-3 justify-center">
              <div className="w-full bg-[#FCF8F5] flex h-10 align-middle items-center justify-center">
                <img src={tree} />
                <p className="text-xs">This is a carbon-neutral delievery</p>
              </div>
              <>
                {!showConfirmation ? (
                  <>
                    <button
                      onClick={() => setShowConfirmation(true)}
                      className="h-8 cursor-pointer rounded-xl hover:opacity-85 mt-5 w-full bg-[#952C0C] text-white text-sm"
                    >
                      Confirm Order
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setShowConfirmation(true)}
                      className="h-8 cursor-pointer rounded-xl hover:opacity-85 mt-5 w-full bg-[#952C0C] text-white text-sm"
                    >
                      Confirm Order
                    </button>
                    <OrderConfirmation />
                  </>
                )}
              </>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;
