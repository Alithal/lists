import React from "react";
import ReactDOM from "react-dom/client";
import RegisterForm from "./App.jsx";
import "./App.css";
import LoginForm from "./Login.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RegisterForm />
    <LoginForm />
  </React.StrictMode>
);
