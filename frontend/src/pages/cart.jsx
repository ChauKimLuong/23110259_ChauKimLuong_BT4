import { DeleteOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { Button, Empty, InputNumber, Popconfirm, Spin, message } from "antd";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";
import { formatCurrency } from "../data/products";
import { clearCartAPI, getCartAPI, removeCartItemAPI, updateCartItemAPI } from "../util/api";

const Cart = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState({
    items: [],
    summary: {
      totalItems: 0,
      subtotal: 0,
      shippingFee: 0,
      total: 0
    }
  });

  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await getCartAPI();
      setCart(response.DT);
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không tải được giỏ hàng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth.isAuthenticated) {
      fetchCart();
    }
  }, [auth.isAuthenticated]);

  const updateQuantity = async (productId, quantity) => {
    try {
      const response = await updateCartItemAPI(productId, quantity);
      setCart(response.DT);
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không cập nhật được số lượng");
    }
  };

  const removeItem = async (productId) => {
    try {
      const response = await removeCartItemAPI(productId);
      setCart(response.DT);
      message.success("Đã xóa sản phẩm khỏi giỏ hàng");
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không xóa được sản phẩm");
    }
  };

  const clearCart = async () => {
    try {
      const response = await clearCartAPI();
      setCart(response.DT);
      message.success("Đã xóa giỏ hàng");
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không xóa được giỏ hàng");
    }
  };

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase text-red-600">Giỏ hàng</p>
            <h1 className="text-3xl font-extrabold text-slate-950">Sản phẩm đã chọn</h1>
          </div>
          {cart.items.length > 0 && (
            <Popconfirm title="Xóa toàn bộ giỏ hàng?" onConfirm={clearCart}>
              <Button danger icon={<DeleteOutlined />}>
                Xóa giỏ hàng
              </Button>
            </Popconfirm>
          )}
        </div>

        {loading ? (
          <div className="grid rounded-lg border border-slate-200 bg-white py-16">
            <Spin />
          </div>
        ) : cart.items.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white py-16">
            <Empty description="Giỏ hàng đang trống" />
            <div className="mt-4 flex justify-center">
              <Button type="primary" onClick={() => navigate("/")}>
                Tiếp tục mua hàng
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm" key={item.product.id}>
                  <div className="grid gap-4 md:grid-cols-[120px_1fr_150px_140px_42px] md:items-center">
                    <Link to={`/products/${item.product.slug}`}>
                      <img
                        className="h-28 w-full rounded-md object-cover"
                        src={item.product.image}
                        alt={item.product.name}
                      />
                    </Link>
                    <div>
                      <Link className="text-lg font-extrabold text-slate-950 hover:text-red-600" to={`/products/${item.product.slug}`}>
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm font-semibold text-slate-500">Tồn kho: {item.product.stock}</p>
                      <p className="mt-2 font-bold text-red-600">{formatCurrency(item.product.price)}</p>
                    </div>
                    <InputNumber
                      min={1}
                      max={item.product.stock}
                      value={item.quantity}
                      onChange={(value) => updateQuantity(item.product.id, value || 1)}
                    />
                    <strong className="text-right text-lg text-slate-950">{formatCurrency(item.itemTotal)}</strong>
                    <Popconfirm title="Xóa sản phẩm này?" onConfirm={() => removeItem(item.product.id)}>
                      <Button danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2 text-lg font-extrabold text-slate-950">
                <ShoppingCartOutlined /> Tóm tắt đơn hàng
              </div>
              <div className="space-y-3 text-sm font-semibold text-slate-600">
                <div className="flex justify-between">
                  <span>Số lượng</span>
                  <span>{cart.summary.totalItems}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span>{formatCurrency(cart.summary.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí giao hàng</span>
                  <span>{formatCurrency(cart.summary.shippingFee)}</span>
                </div>
                <div className="border-t border-slate-200 pt-3 text-lg font-extrabold text-slate-950">
                  <div className="flex justify-between">
                    <span>Tổng thanh toán</span>
                    <span className="text-red-600">{formatCurrency(cart.summary.total)}</span>
                  </div>
                </div>
              </div>
              <Button className="mt-5 h-11 w-full rounded-lg bg-slate-950 font-bold text-white hover:!bg-red-600 hover:!text-white" onClick={() => navigate("/checkout")}>
                Thanh toán COD
              </Button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
};

export default Cart;
