const configuredApiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const API_URL = configuredApiUrl.replace(/\/$/, "");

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
    throw new Error("Cannot connect to VetCare. Check the API server address and connection.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}

// Public account access
export const registerShop = details =>
  apiRequest("/users/register", {
    method: "POST",
    body: JSON.stringify(details)
  });

export const loginUser = credentials =>
  apiRequest("/users/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

export const getProfile = () => apiRequest("/users/profile");
export const changePassword = credentials =>
  apiRequest("/users/change-password", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

// Shop details and team
export const getOrganization = () => apiRequest("/organizations/me");
export const updateOrganization = details =>
  apiRequest("/organizations/me", {
    method: "PATCH",
    body: JSON.stringify(details)
  });
export const getMembers = () => apiRequest("/users/members");
export const createMember = details =>
  apiRequest("/users/members", {
    method: "POST",
    body: JSON.stringify(details)
  });
export const updateMember = (id, details) =>
  apiRequest(`/users/members/${id}`, {
    method: "PATCH",
    body: JSON.stringify(details)
  });

// Products
export const getProducts = () => apiRequest("/products");
export const createProduct = product =>
  apiRequest("/products", { method: "POST", body: JSON.stringify(product) });
export const updateProduct = (id, product) =>
  apiRequest(`/products/${id}`, { method: "PUT", body: JSON.stringify(product) });
export const deleteProduct = id =>
  apiRequest(`/products/${id}`, { method: "DELETE" });

// Suppliers
export const getSuppliers = () => apiRequest("/suppliers");
export const createSupplier = supplier =>
  apiRequest("/suppliers", { method: "POST", body: JSON.stringify(supplier) });
export const updateSupplier = (id, supplier) =>
  apiRequest(`/suppliers/${id}`, { method: "PUT", body: JSON.stringify(supplier) });
export const deleteSupplier = id =>
  apiRequest(`/suppliers/${id}`, { method: "DELETE" });

// Inventory and stock history
export const getStockBatches = () => apiRequest("/stock");
export const getProductBatches = productId => apiRequest(`/stock/product/${productId}`);
export const receiveStock = stock =>
  apiRequest("/stock", { method: "POST", body: JSON.stringify(stock) });
export const getStockHistory = () => apiRequest("/stock/history");

// Sales
export const getSales = () => apiRequest("/sales");
export const createSale = sale =>
  apiRequest("/sales", { method: "POST", body: JSON.stringify(sale) });
