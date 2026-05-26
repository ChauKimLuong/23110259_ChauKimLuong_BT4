import {
  HistoryOutlined,
  LoginOutlined,
  LogoutOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  TeamOutlined,
  UserAddOutlined
} from "@ant-design/icons";
import { Button, Layout, Menu } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth.context";

const { Header } = Layout;

const AppHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const selectedKey = location.pathname.startsWith("/products") ? "/" : location.pathname;
  const menuItems = auth.isAuthenticated
    ? [
        {
          key: "/",
          icon: <ShopOutlined />,
          label: <Link to="/">Cửa hàng</Link>
        },
        {
          key: "/cart",
          icon: <ShoppingCartOutlined />,
          label: <Link to="/cart">Giỏ hàng</Link>
        },
        {
          key: "/orders",
          icon: <HistoryOutlined />,
          label: <Link to="/orders">Đơn hàng</Link>
        },
        {
          key: "/user",
          icon: <TeamOutlined />,
          label: <Link to="/user">Tài khoản</Link>
        }
      ]
    : [
        {
          key: "/login",
          icon: <LoginOutlined />,
          label: <Link to="/login">Đăng nhập</Link>
        },
        {
          key: "/register",
          icon: <UserAddOutlined />,
          label: <Link to="/register">Đăng ký</Link>
        }
      ];

  return (
    <Header className="app-header">
      <Menu className="app-menu" mode="horizontal" selectedKeys={[selectedKey]} items={menuItems} />
      {auth.isAuthenticated && (
        <div className="header-user">
          <span className="user-name">{auth.user?.name}</span>
          <Button className="btn-ghost" icon={<LogoutOutlined />} onClick={handleLogout}>
            Đăng xuất
          </Button>
        </div>
      )}
    </Header>
  );
};

export default AppHeader;
