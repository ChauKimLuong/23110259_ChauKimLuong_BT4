import { Layout, Spin } from "antd";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./components/context/auth.context";
import AppHeader from "./components/layout/header";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";
import Home from "./pages/home";
import Login from "./pages/login";
import Orders from "./pages/orders";
import ProductDetail from "./pages/product-detail";
import Register from "./pages/register";
import User from "./pages/user";

const { Content } = Layout;

const GuestRoute = ({ children }) => {
  const { auth } = useAuth();
  return auth.isAuthenticated ? <Navigate to="/" replace /> : children;
};

const App = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="page-loader">
        <Spin />
      </div>
    );
  }

  return (
    <Layout>
      <AppHeader />
      <Content className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route path="/user" element={<User />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Content>
    </Layout>
  );
};

export default App;
