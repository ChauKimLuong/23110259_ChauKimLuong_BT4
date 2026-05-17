import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";
import "antd/dist/reset.css";
import App from "./App";
import { AuthProvider } from "./components/context/auth.context";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#d90429",
          colorText: "#1a1a1a",
          colorTextSecondary: "#444444",
          colorBorder: "#e2e8f0",
          borderRadius: 8,
          fontFamily: "Inter, Arial, Helvetica, sans-serif"
        },
        components: {
          Button: {
            controlHeight: 42,
            fontWeight: 700,
            primaryShadow: "none"
          },
          Card: {
            borderRadiusLG: 16,
            boxShadowTertiary: "0 10px 25px rgba(0, 0, 0, 0.03)"
          },
          Menu: {
            itemSelectedColor: "#d90429",
            horizontalItemSelectedColor: "#d90429"
          }
        }
      }}
    >
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ConfigProvider>
  </React.StrictMode>
);
