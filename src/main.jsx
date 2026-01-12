import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import CartAmountProvider from "../Contexts/totalCartAmout-context.jsx";
import CartArryProvier from "../Contexts/cartArry-context.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartArryProvier>
      <CartAmountProvider>
        <App />
      </CartAmountProvider>
    </CartArryProvier>
  </StrictMode>
);
