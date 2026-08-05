import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PayPalScriptProvider
      options={{
        clientId:
          "AXii3R-Cn9W1d3aIgHAC-Ar-PGROtfLjcwj9DfWlkyT7Pu7ta8WIJzi2tT-FfsfFInwVlPbDnF48D3JW",
        currency: "USD",
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PayPalScriptProvider>
  </StrictMode>
);
