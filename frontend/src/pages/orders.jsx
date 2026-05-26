import { ClockCircleOutlined, CloseCircleOutlined, ShoppingOutlined } from "@ant-design/icons";
import { Button, Empty, Modal, Steps, Tag, message } from "antd";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";
import { formatCurrency } from "../data/products";
import { cancelOrderAPI, getOrdersAPI } from "../util/api";

const statusColors = {
  NEW: "blue",
  CONFIRMED: "cyan",
  PREPARING: "gold",
  SHIPPING: "purple",
  DELIVERED: "green",
  CANCELLED: "red",
  CANCEL_REQUESTED: "orange"
};

const Orders = () => {
  const { auth } = useAuth();
  const [searchParams] = useSearchParams();
  const highlightedOrderId = searchParams.get("highlight");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cancelingId, setCancelingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await getOrdersAPI();
      setOrders(response.DT);
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không tải được đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (auth.isAuthenticated) {
      fetchOrders();
    }
  }, [auth.isAuthenticated]);

  const requestCancel = (order) => {
    Modal.confirm({
      title: order.cancelMode === "REQUEST" ? "Gửi yêu cầu hủy đơn?" : "Hủy đơn hàng?",
      content:
        order.cancelMode === "REQUEST"
          ? "Đơn đang ở bước chuẩn bị hàng, hệ thống sẽ chuyển thành yêu cầu hủy để shop xử lý."
          : "Đơn còn trong 30 phút đầu, hệ thống sẽ hủy ngay và hoàn lại tồn kho.",
      okText: "Xác nhận",
      cancelText: "Đóng",
      onOk: async () => {
        setCancelingId(order.id);
        try {
          await cancelOrderAPI(order.id, "Khách hàng yêu cầu hủy");
          message.success(order.cancelMode === "REQUEST" ? "Đã gửi yêu cầu hủy" : "Đã hủy đơn hàng");
          await fetchOrders();
        } catch (error) {
          message.error(error?.response?.data?.EM || "Không thể hủy đơn");
        } finally {
          setCancelingId(null);
        }
      }
    });
  };

  const sortedOrders = useMemo(() => {
    if (!highlightedOrderId) return orders;
    return [...orders].sort((a, b) => Number(b.id === highlightedOrderId) - Number(a.id === highlightedOrderId));
  }, [highlightedOrderId, orders]);

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase text-red-600">Theo dõi đơn hàng</p>
          <h1 className="text-3xl font-extrabold text-slate-950">Lịch sử mua hàng</h1>
        </div>

        {!loading && sortedOrders.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white py-16">
            <Empty description="Bạn chưa có đơn hàng nào" />
          </div>
        ) : (
          <div className="space-y-5">
            {sortedOrders.map((order) => (
              <article
                className={`rounded-lg border bg-white p-5 shadow-sm ${
                  order.id === highlightedOrderId ? "border-red-300 ring-2 ring-red-100" : "border-slate-200"
                }`}
                key={order.id}
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-extrabold text-slate-950">#{order.code}</h2>
                      <Tag color={statusColors[order.status]}>{order.statusLabel}</Tag>
                      <Tag>COD</Tag>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                      <ClockCircleOutlined /> Đặt lúc {new Date(order.createdAt).toLocaleString("vi-VN")}
                    </p>
                    {order.status === "NEW" && (
                      <p className="mt-1 text-sm font-semibold text-slate-500">
                        Tự động xác nhận sau: {new Date(order.autoConfirmAt).toLocaleString("vi-VN")}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-500">Tổng thanh toán</p>
                    <p className="text-2xl font-extrabold text-red-600">{formatCurrency(order.total)}</p>
                  </div>
                </div>

                <Steps
                  className="mb-5"
                  size="small"
                  current={Math.max(order.timeline.findLastIndex?.((item) => item.done) ?? 0, 0)}
                  items={order.timeline.map((item) => ({
                    title: item.label,
                    status: item.done ? "finish" : "wait"
                  }))}
                />

                <div className="grid gap-3 md:grid-cols-2">
                  {order.items.map((item) => (
                    <Link
                      className="flex gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3"
                      key={`${order.id}-${item.product}`}
                      to={`/products/${item.slug}`}
                    >
                      <img className="h-16 w-16 rounded-md object-cover" src={item.image} alt={item.name} />
                      <div className="flex-1">
                        <p className="font-extrabold text-slate-950">{item.name}</p>
                        <p className="text-sm font-semibold text-slate-500">
                          {formatCurrency(item.price)} x {item.quantity}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="text-sm font-semibold text-slate-600">
                    <ShoppingOutlined /> Giao đến: {order.shippingInfo.address}
                  </div>
                  {order.canCancel ? (
                    <Button
                      danger
                      icon={<CloseCircleOutlined />}
                      loading={cancelingId === order.id}
                      onClick={() => requestCancel(order)}
                    >
                      {order.cancelMode === "REQUEST" ? "Gửi yêu cầu hủy" : "Hủy đơn"}
                    </Button>
                  ) : (
                    <span className="text-sm font-semibold text-slate-400">Không thể hủy ở trạng thái hiện tại</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Orders;
