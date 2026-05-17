// @ts-nocheck

export const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  }).format(value || 0);

export const getCategoryName = (categoryId, categories = []) =>
  categories.find((category) => category.id === categoryId)?.name || categoryId;
