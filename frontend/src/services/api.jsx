const API_URL = "http://localhost:5000/api";

// Reusable function for sending requests to the backend
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("vetcareToken");

  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error("Cannot connect to VetCare backend. Check that the server is running.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

// Authentication
export const loginUser = credentials =>
  apiRequest("/users/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

export const getProfile = () => apiRequest("/users/profile");

// Products
export const getProducts = () => apiRequest("/products");

export const createProduct = product =>
  apiRequest("/products", {
    method: "POST",
    body: JSON.stringify(product)
  });

export const updateProduct = (id, product) =>
  apiRequest(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(product)
  });

export const deleteProduct = id =>
  apiRequest(`/products/${id}`, { method: "DELETE" });

// Suppliers
export const getSuppliers = () => apiRequest("/suppliers");

export const createSupplier = supplier =>
  apiRequest("/suppliers", {
    method: "POST",
    body: JSON.stringify(supplier)
  });

export const updateSupplier = (id, supplier) =>
  apiRequest(`/suppliers/${id}`, {
    method: "PUT",
    body: JSON.stringify(supplier)
  });

export const deleteSupplier = id =>
  apiRequest(`/suppliers/${id}`, { method: "DELETE" });

// Stock batches
export const getStockBatches = () => apiRequest("/stock");

export const getProductBatches = productId =>
  apiRequest(`/stock/product/${productId}`);

export const receiveStock = stock =>
  apiRequest("/stock", {
    method: "POST",
    body: JSON.stringify(stock)
  });

// Sales
export const getSales = () => apiRequest("/sales");

export const createSale = sale =>
  apiRequest("/sales", {
    method: "POST",
    body: JSON.stringify(sale)
  });
