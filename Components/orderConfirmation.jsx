import tick from "../src/Images/icon-order-confirmed.svg";

import { CartArryContext } from "../Contexts/cartArry-context";
import { useContext } from "react";

const OrderConfirmation = () => {
  const { cartArray, setcartArray } = useContext(CartArryContext);

  const totalOrderAmount = cartArray.reduce(
    (sum, item) => sum + item.orderTotal,
    0
  );

  return (
    <div className="fixed inset-0 bg-gray-400/35 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-2/6 max-h-[90vh] flex flex-col">
        <img src={tick} className="w-10 h-10" />
        <p className="mt-3 text-[#200E0A] text-2xl font-bold">
          Order Confirmation
        </p>
        <p className="text-[#89807F] text-xs mt-1">
          We hope you enjoy your food!
        </p>
        <div className="mt-4 flex-1 overflow-y-auto bg-[#FCF8F5] rounded-xl">
          <div className="z-100 p-3">
            {cartArray.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 border-b border-gray-300"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image.thumbnail}
                    width={55}
                    height={55}
                    className="rounded-xl"
                  />

                  <div>
                    <p className="text-xs text-[#ADA7A6] mb-2">{item.name}</p>
                    <div className="flex gap-2 text-xs">
                      <p className="font-bold text-[#B43B1B]">
                        {item.quantity}x
                      </p>
                      <p className="text-[#A89F9F]">
                        @ ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="font-bold text-[#8E7F7B] min-w-17.5 text-right">
                  ${(item.quantity * item.price).toFixed(2)}
                </p>
              </div>
            ))}
            <div className="mt-3">
              <div className="flex justify-between items-center">
                <p className="text-sm italic text-[#21110D]">Order Total</p>
                <p className="text-xl font-bold text-[#21110D]">
                  ${totalOrderAmount.toFixed(2)}
                </p>
              </div>
              <a href="/">
                <button className="h-8 cursor-pointer rounded-xl hover:opacity-85 mt-5 w-full bg-[#952C0C] text-white text-sm">
                  Start New Order
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
