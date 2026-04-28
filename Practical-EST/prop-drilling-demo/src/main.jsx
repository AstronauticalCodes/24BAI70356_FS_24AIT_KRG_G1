import React from "react";
import ReactDOM from "react-dom/client";
import CounterApp from "./components/CounterApp";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <hr />
    <CounterApp />
  </React.StrictMode>
);
