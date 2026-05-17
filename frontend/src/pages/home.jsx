import { FireOutlined, SearchOutlined, ShoppingOutlined, StarFilled } from "@ant-design/icons";
import { Button, Checkbox, Empty, Input, Select, Slider, Spin, Tag, message } from "antd";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../components/context/auth.context";
import { formatCurrency, getCategoryName } from "../data/products";
import { getProductsAPI } from "../util/api";

const priceMarks = {
  0: "0",
  1000000: "1tr",
  2000000: "2tr",
  3000000: "3tr"
};

const ProductCard = ({ product, categories }) => (
  <Link
    className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    to={`/products/${product.slug}`}
  >
    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
      <img
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        src={product.images[0]}
        alt={product.name}
      />
      <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
        {product.badge}
      </span>
    </div>
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase text-slate-500">
          {getCategoryName(product.category, categories)}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-500">
          <StarFilled /> {product.rating}
        </span>
      </div>
      <h3 className="mt-2 text-lg font-extrabold text-slate-950">{product.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
      <div className="mt-4 flex items-end gap-2">
        <span className="text-xl font-extrabold text-red-600">{formatCurrency(product.price)}</span>
        {product.oldPrice > 0 && (
          <span className="pb-0.5 text-sm font-semibold text-slate-400 line-through">
            {formatCurrency(product.oldPrice)}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-slate-500">
        <span>Tồn: {product.stock}</span>
        <span>Đã bán: {product.sold}</span>
      </div>
    </div>
  </Link>
);

const Home = () => {
  const { auth } = useAuth();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 3000000]);
  const [onlyStock, setOnlyStock] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState("featured");
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [storeData, setStoreData] = useState({
    products: [],
    categories: [],
    availableTags: [],
    sections: {
      promotionProducts: [],
      latestProducts: [],
      bestSellers: []
    },
    meta: {
      total: 0
    }
  });

  const categories = useMemo(
    () => [{ id: "all", name: "Tất cả" }, ...storeData.categories],
    [storeData.categories]
  );

  useEffect(() => {
    if (!auth.isAuthenticated) {
      return;
    }

    const fetchProducts = async () => {
      setLoadingProducts(true);

      try {
        const response = await getProductsAPI({
          keyword,
          category,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
          inStock: onlyStock,
          tags: selectedTags.join(","),
          sortBy
        });

        setStoreData(response.DT);
      } catch (error) {
        message.error(error?.response?.data?.EM || "Không tải được sản phẩm");
      } finally {
        setLoadingProducts(false);
      }
    };

    const timer = setTimeout(fetchProducts, 250);
    return () => clearTimeout(timer);
  }, [auth.isAuthenticated, category, keyword, onlyStock, priceRange, selectedTags, sortBy]);

  const filteredProducts = storeData.products;
  const promotionProducts = storeData.sections.promotionProducts;
  const latestProducts = storeData.sections.latestProducts;
  const bestSellers = storeData.sections.bestSellers;
  const heroProduct = bestSellers[0] || filteredProducts[0];

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!heroProduct && loadingProducts) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <Spin />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1fr_420px] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-wide text-red-600">KeyLab Store</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-slate-950 md:text-6xl">
              Bàn phím cơ và phụ kiện cho góc làm việc gọn, êm, đẹp.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Chào {auth.user?.name}, hôm nay cửa hàng có ưu đãi cho keyboard hot-swap, keycap PBT và phụ kiện setup.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="rounded-lg bg-slate-950 px-5 py-3 font-bold text-white hover:bg-red-600" href="#products">
                Mua ngay
              </a>
              <a
                className="rounded-lg border border-slate-300 px-5 py-3 font-bold text-slate-800 hover:border-red-600 hover:text-red-600"
                href="#filters"
              >
                Lọc sản phẩm
              </a>
            </div>
          </div>

          {heroProduct && (
            <Link
              className="group overflow-hidden rounded-lg border border-slate-200 bg-slate-950 text-white shadow-xl"
              to={`/products/${heroProduct.slug}`}
            >
              <img
                className="h-72 w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 md:h-96"
                src={heroProduct.images[0]}
                alt={heroProduct.name}
              />
              <div className="p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-red-300">
                  <FireOutlined /> Bán chạy nhất
                </div>
                <h2 className="text-2xl font-extrabold">{heroProduct.name}</h2>
                <p className="mt-2 text-slate-300">{heroProduct.shortDescription}</p>
                <p className="mt-4 text-2xl font-extrabold text-white">{formatCurrency(heroProduct.price)}</p>
              </div>
            </Link>
          )}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 md:grid-cols-3 lg:px-8">
        <div className="rounded-lg border border-red-100 bg-red-50 p-5">
          <p className="text-sm font-bold uppercase text-red-600">Khuyến mãi</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-950">Giảm đến 400.000đ</h2>
          <p className="mt-2 text-sm text-slate-600">{promotionProducts.map((item) => item.name).join(", ")}</p>
        </div>
        <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-5">
          <p className="text-sm font-bold uppercase text-emerald-700">Mới nhất</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-950">{latestProducts.length} sản phẩm vừa cập nhật</h2>
          <p className="mt-2 text-sm text-slate-600">Keyboard, switch và deskmat mới cho học tập và làm việc.</p>
        </div>
        <div className="rounded-lg border border-amber-100 bg-amber-50 p-5">
          <p className="text-sm font-bold uppercase text-amber-700">Bán chạy</p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-950">{bestSellers[0]?.sold || 0}+ lượt bán</h2>
          <p className="mt-2 text-sm text-slate-600">Các mẫu được chọn nhiều nhất trong tuần này.</p>
        </div>
      </section>

      <section id="filters" className="mx-auto w-full max-w-7xl px-4 pb-4 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_180px_260px_160px]">
            <Input
              allowClear
              size="large"
              prefix={<SearchOutlined />}
              placeholder="Tìm bàn phím, keycap, switch..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <Select
              size="large"
              value={category}
              onChange={setCategory}
              options={categories.map((item) => ({ value: item.id, label: item.name }))}
            />
            <Select
              mode="multiple"
              size="large"
              maxTagCount="responsive"
              placeholder="Tag"
              value={selectedTags}
              onChange={setSelectedTags}
              options={storeData.availableTags.map((tag) => ({ value: tag, label: tag }))}
            />
            <Select
              size="large"
              value={sortBy}
              onChange={setSortBy}
              options={[
                { value: "featured", label: "Nổi bật" },
                { value: "new", label: "Mới nhất" },
                { value: "sold", label: "Bán chạy" },
                { value: "price-asc", label: "Giá tăng" },
                { value: "price-desc", label: "Giá giảm" }
              ]}
            />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_180px]">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-600">
                <span>Khoảng giá</span>
                <span>
                  {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                </span>
              </div>
              <Slider
                range
                min={0}
                max={3000000}
                step={50000}
                marks={priceMarks}
                value={priceRange}
                onChange={setPriceRange}
              />
            </div>
            <div className="flex items-center lg:justify-end">
              <Checkbox checked={onlyStock} onChange={(event) => setOnlyStock(event.target.checked)}>
                Còn hàng
              </Checkbox>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase text-red-600">Danh sách sản phẩm</p>
            <h2 className="text-3xl font-extrabold text-slate-950">
              {storeData.meta.total} sản phẩm phù hợp
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {storeData.categories.map((item) => (
              <Tag
                className="cursor-pointer rounded-md px-3 py-1 text-sm font-semibold"
                color={category === item.id ? "red" : "default"}
                key={item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.name}
              </Tag>
            ))}
          </div>
        </div>

        {loadingProducts ? (
          <div className="grid rounded-lg border border-slate-200 bg-white py-14">
            <Spin />
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard product={product} categories={storeData.categories} key={product.id} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white py-14">
            <Empty description="Không tìm thấy sản phẩm phù hợp" />
            <div className="mt-4 flex justify-center">
              <Button
                onClick={() => {
                  setKeyword("");
                  setCategory("all");
                  setPriceRange([0, 3000000]);
                  setOnlyStock(false);
                  setSelectedTags([]);
                }}
              >
                Xóa bộ lọc
              </Button>
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-12 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {bestSellers.map((product) => (
            <Link
              className="flex gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md"
              key={product.id}
              to={`/products/${product.slug}`}
            >
              <img className="h-24 w-24 rounded-md object-cover" src={product.images[0]} alt={product.name} />
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-red-600">
                  <ShoppingOutlined /> Best seller
                </p>
                <h3 className="mt-1 font-extrabold text-slate-950">{product.name}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">Đã bán {product.sold}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
