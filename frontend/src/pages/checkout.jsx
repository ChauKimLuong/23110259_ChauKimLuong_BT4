import { CreditCardOutlined, DollarCircleOutlined, WalletOutlined } from "@ant-design/icons";
import { Button, Form, Input, Radio, Spin, message } from "antd";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";
import { formatCurrency } from "../data/products";
import { checkoutAPI, getCartAPI } from "../util/api";

const Checkout = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [cart, setCart] = useState({
    items: [],
    summary: {
      subtotal: 0,
      shippingFee: 0,
      total: 0
    }
  });

  useEffect(() => {
    if (!auth.isAuthenticated) {
      return;
    }

    const fetchCart = async () => {
      setLoading(true);
      try {
        const response = await getCartAPI();
        setCart(response.DT);
        form.setFieldsValue({
          fullName: auth.user?.name || ""
        });
      } catch (error) {
        message.error(error?.response?.data?.EM || "Không tải được giỏ hàng");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [auth.isAuthenticated, auth.user?.name, form]);

  const onFinish = async (values) => {
    setSubmitting(true);
    try {
      const response = await checkoutAPI({
        paymentMethod: "COD",
        shippingInfo: {
          fullName: values.fullName,
          phone: values.phone,
          address: values.address,
          note: values.note || ""
        }
      });
      message.success("Đặt hàng COD thành công");
      navigate(`/orders?highlight=${response.DT.id}`);
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không thể đặt hàng");
    } finally {
      setSubmitting(false);
    }
  };

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase text-red-600">Thanh toán</p>
          <h1 className="text-3xl font-extrabold text-slate-950">Xác nhận đơn hàng</h1>
        </div>

        {loading ? (
          <div className="grid rounded-lg border border-slate-200 bg-white py-16">
            <Spin />
          </div>
        ) : cart.items.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
            <p className="font-semibold text-slate-600">Giỏ hàng đang trống.</p>
            <Link className="mt-4 inline-block font-bold text-red-600" to="/">
              Quay lại mua hàng
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-xl font-extrabold text-slate-950">Thông tin nhận hàng</h2>
              <Form form={form} layout="vertical" requiredMark="optional" onFinish={onFinish}>
                <Form.Item label="Họ tên" name="fullName" rules={[{ required: true, message: "Nhập họ tên" }]}>
                  <Input size="large" placeholder="Nguyễn Văn A" />
                </Form.Item>
                <Form.Item label="Số điện thoại" name="phone" rules={[{ required: true, message: "Nhập số điện thoại" }]}>
                  <Input size="large" placeholder="09xxxxxxxx" />
                </Form.Item>
                <Form.Item label="Địa chỉ giao hàng" name="address" rules={[{ required: true, message: "Nhập địa chỉ" }]}>
                  <Input.TextArea rows={3} placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" />
                </Form.Item>
                <Form.Item label="Ghi chú" name="note">
                  <Input.TextArea rows={2} placeholder="Thời gian nhận hàng, lưu ý cho shop..." />
                </Form.Item>

                <div className="mb-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 text-sm font-bold uppercase text-slate-500">Phương thức thanh toán</p>
                  <Radio.Group value="COD" className="w-full">
                    <div className="grid gap-3 md:grid-cols-3">
                      <Radio.Button className="h-auto rounded-lg border-slate-300 p-4" value="COD">
                        <div className="flex items-center gap-2 font-extrabold">
                          <DollarCircleOutlined /> COD
                        </div>
                        <p className="mt-1 text-xs text-slate-500">Thanh toán khi nhận hàng</p>
                      </Radio.Button>
                      <Radio.Button className="h-auto rounded-lg p-4" value="EWALLET" disabled>
                        <div className="flex items-center gap-2 font-extrabold">
                          <WalletOutlined /> Ví điện tử
                        </div>
                        <p className="mt-1 text-xs text-slate-500">Có thể tích hợp MoMo/ZaloPay sau</p>
                      </Radio.Button>
                      <Radio.Button className="h-auto rounded-lg p-4" value="CARD" disabled>
                        <div className="flex items-center gap-2 font-extrabold">
                          <CreditCardOutlined /> Thẻ
                        </div>
                        <p className="mt-1 text-xs text-slate-500">Chưa bật trong bài này</p>
                      </Radio.Button>
                    </div>
                  </Radio.Group>
                </div>

                <Button
                  htmlType="submit"
                  loading={submitting}
                  className="h-11 rounded-lg bg-slate-950 px-6 font-bold text-white hover:!bg-red-600 hover:!text-white"
                >
                  Đặt hàng COD
                </Button>
              </Form>
            </div>

            <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-xl font-extrabold text-slate-950">Đơn hàng</h2>
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div className="flex gap-3" key={item.product.id}>
                    <img className="h-16 w-16 rounded-md object-cover" src={item.product.image} alt={item.product.name} />
                    <div className="flex-1">
                      <p className="font-bold text-slate-950">{item.product.name}</p>
                      <p className="text-sm font-semibold text-slate-500">SL: {item.quantity}</p>
                    </div>
                    <strong>{formatCurrency(item.itemTotal)}</strong>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm font-semibold text-slate-600">
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span>{formatCurrency(cart.summary.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí giao hàng</span>
                  <span>{formatCurrency(cart.summary.shippingFee)}</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold text-slate-950">
                  <span>Tổng cộng</span>
                  <span className="text-red-600">{formatCurrency(cart.summary.total)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
};

export default Checkout;
