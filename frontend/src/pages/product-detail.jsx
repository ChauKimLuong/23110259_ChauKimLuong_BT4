import { MinusOutlined, PlusOutlined, ShoppingCartOutlined, StarFilled } from "@ant-design/icons";
import { Button, Empty, InputNumber, Spin, Tag, message } from "antd";
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useAuth } from "../components/context/auth.context";
import { formatCurrency, getCategoryName } from "../data/products";
import { addCartItemAPI, getProductDetailAPI } from "../util/api";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const ProductDetail = () => {
  const { auth } = useAuth();
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [addingCart, setAddingCart] = useState(false);
  const [detailData, setDetailData] = useState({
    product: null,
    relatedProducts: [],
    categories: []
  });

  useEffect(() => {
    if (!auth.isAuthenticated) {
      return;
    }

    const fetchProduct = async () => {
      setLoadingProduct(true);
      setLoadError(false);
      setQuantity(1);

      try {
        const response = await getProductDetailAPI(slug);
        setDetailData(response.DT);
      } catch (error) {
        setLoadError(true);
        message.error(error?.response?.data?.EM || "Không tải được chi tiết sản phẩm");
        setDetailData({
          product: null,
          relatedProducts: [],
          categories: []
        });
      } finally {
        setLoadingProduct(false);
      }
    };

    fetchProduct();
  }, [auth.isAuthenticated, slug]);

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (loadingProduct) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <Spin />
      </div>
    );
  }

  if (!detailData.product) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
        <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
          <Empty description={loadError ? "Không tải được chi tiết sản phẩm" : "Không tìm thấy sản phẩm"} />
          <Link className="mt-4 inline-block font-bold text-red-600" to="/">
            Quay lại cửa hàng
          </Link>
        </div>
      </main>
    );
  }

  const { product, relatedProducts, categories } = detailData;
  const increaseQuantity = () => setQuantity((current) => Math.min(current + 1, product.stock));
  const decreaseQuantity = () => setQuantity((current) => Math.max(current - 1, 1));
  const addToCart = async () => {
    setAddingCart(true);

    try {
      await addCartItemAPI(product.id, quantity);
      message.success("Đã thêm sản phẩm vào giỏ hàng");
    } catch (error) {
      message.error(error?.response?.data?.EM || "Không thêm được vào giỏ hàng");
    } finally {
      setAddingCart(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <Swiper
            className="product-main-swiper"
            modules={[FreeMode, Navigation, Thumbs]}
            navigation
            spaceBetween={12}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          >
            {product.images.map((image) => (
              <SwiperSlide key={image}>
                <img className="h-[360px] w-full object-cover md:h-[540px]" src={image} alt={product.name} />
              </SwiperSlide>
            ))}
          </Swiper>

          {product.images.length > 1 && (
            <Swiper
              className="product-thumb-swiper border-t border-slate-200 p-3"
              modules={[FreeMode, Navigation, Thumbs]}
              onSwiper={setThumbsSwiper}
              slidesPerView={4}
              freeMode
              watchSlidesProgress
              spaceBetween={10}
            >
              {product.images.map((image) => (
                <SwiperSlide key={image}>
                  <img className="h-20 w-full cursor-pointer rounded-md object-cover" src={image} alt={product.name} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Tag color="red">{product.badge}</Tag>
            <Tag>{getCategoryName(product.category, categories)}</Tag>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
              <StarFilled /> {product.rating}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-950 md:text-4xl">{product.name}</h1>
          <p className="mt-3 text-base leading-7 text-slate-600">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-3xl font-extrabold text-red-600">{formatCurrency(product.price)}</span>
            {product.oldPrice > 0 && (
              <span className="pb-1 text-lg font-semibold text-slate-400 line-through">
                {formatCurrency(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm font-semibold text-slate-700 sm:grid-cols-3">
            <div>
              <span className="block text-slate-500">Tồn kho</span>
              <strong className={product.stock <= 10 ? "text-red-600" : "text-emerald-600"}>
                {product.stock} sản phẩm
              </strong>
            </div>
            <div>
              <span className="block text-slate-500">Đã bán</span>
              <strong>{product.sold} sản phẩm</strong>
            </div>
            <div>
              <span className="block text-slate-500">Màu sắc</span>
              <strong>{product.colors.join(", ")}</strong>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-bold uppercase text-slate-500">Số lượng</p>
            <div className="flex w-fit items-center rounded-lg border border-slate-300 bg-white">
              <Button type="text" icon={<MinusOutlined />} onClick={decreaseQuantity} disabled={quantity <= 1} />
              <InputNumber
                className="quantity-input"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(value) => setQuantity(value || 1)}
                controls={false}
              />
              <Button
                type="text"
                icon={<PlusOutlined />}
                onClick={increaseQuantity}
                disabled={quantity >= product.stock}
              />
            </div>
          </div>

          <Button
            className="mt-6 h-12 rounded-lg bg-slate-950 px-7 text-base font-bold text-white hover:!bg-red-600 hover:!text-white"
            icon={<ShoppingCartOutlined />}
            loading={addingCart}
            onClick={addToCart}
            disabled={product.stock === 0}
          >
            Thêm vào giỏ hàng
          </Button>
        </article>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-12 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-red-600">Cùng danh mục</p>
            <h2 className="text-2xl font-extrabold text-slate-950">Sản phẩm tương tự</h2>
          </div>
          <Link className="text-sm font-bold text-slate-600 hover:text-red-600" to="/">
            Xem tất cả
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {relatedProducts.map((item) => (
            <Link
              className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
              to={`/products/${item.slug}`}
              key={item.id}
            >
              <img
                className="h-44 w-full object-cover transition group-hover:scale-105"
                src={item.images[0]}
                alt={item.name}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-slate-500">{getCategoryName(item.category, categories)}</p>
                <h3 className="mt-1 font-extrabold text-slate-950">{item.name}</h3>
                <p className="mt-2 font-bold text-red-600">{formatCurrency(item.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
