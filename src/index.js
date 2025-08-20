import React from "react";
import ReactDOM from "react-dom/client";
import "./css/frontend.css";
import "./css/accesibilidad.css";
import "./css/bootstrap.min.css";
import "./css/bootstrap-theme.min.css";
import "./css/reset.css";
import "./css/unal.css";
import "./css/base.css";
import "./css/tablet.css";
import "./css/phone.css";
import "./css/small.css";
import "./css/printer.css";
import App from "./components/App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/auth/store.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
