import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  getProfile,
  getProducts,
  getSuppliers,
  getSales,
  getStockHistory,
  createProduct,
  updateProduct,
  deleteProduct as deleteProductAPI,
  createSupplier,
  updateSupplier,
  receiveStock as receiveStockAPI,
  createSale
} from "../services/api";

const VetCareContext = createContext(null);

export function VetCareProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [sales, setSales] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [organization, setOrganization] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Every endpoint applies the organization from the authenticated JWT.
  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [profileData, productData, supplierData, salesData, historyData] =
        await Promise.all([
          getProfile(),
          getProducts(),
          getSuppliers(),
          getSales(),
          getStockHistory()
        ]);

      setUser(profileData.user);
      setOrganization(profileData.organization);
      localStorage.setItem("vetcareUser", JSON.stringify(profileData.user));
      localStorage.setItem("vetcareOrganization", JSON.stringify(profileData.organization));

      setProducts(productData.map(product => ({
        ...product,
        id: product._id || product.id,
        batches: (product.batches || []).map(batch => ({
          ...batch,
          id: batch._id || batch.id,
          quantity: Number(batch.quantity || 0)
        }))
      })));

      setSuppliers(supplierData.map(supplier => ({
        ...supplier,
        id: supplier._id || supplier.id
      })));

      setSales(salesData);
      setTransactions(historyData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalStock = useMemo(
    () => products.reduce(
      (total, product) => total + (product.batches || []).reduce(
        (sum, batch) => sum + Number(batch.quantity || 0),
        0
      ),
      0
    ),
    [products]
  );

  // Keep the existing product CRUD request flow.
  async function saveProduct(product) {
    const productId = product.id || product._id;
    const productData = {
      name: product.name,
      category: product.category,
      type: product.type,
      brand: product.brand,
      description: product.description,
      unit: product.unit,
      purchasePrice: Number(product.purchasePrice),
      salePrice: Number(product.salePrice),
      minStockLevel: Number(product.minStockLevel)
    };

    if (productId) await updateProduct(productId, productData);
    else await createProduct(productData);

    await loadData();
  }

  async function deleteProduct(id) {
    await deleteProductAPI(id);
    await loadData();
  }

  async function saveSupplier(supplier) {
    const supplierId = supplier.id || supplier._id;
    const supplierData = {
      name: supplier.name,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address,
      notes: supplier.notes
    };

    if (supplierId) await updateSupplier(supplierId, supplierData);
    else await createSupplier(supplierData);

    await loadData();
  }

  async function addStock(stock) {
    await receiveStockAPI({
      productId: stock.productId,
      supplierId: stock.supplierId || undefined,
      batchNumber: stock.batchNumber,
      quantity: Number(stock.quantity),
      purchasePrice: Number(stock.purchasePrice),
      expiryDate: stock.expiryDate || undefined
    });

    await loadData();
    return true;
  }

  async function recordSale(sale) {
    await createSale({
      productId: sale.productId,
      quantity: Number(sale.quantity),
      paymentMethod: sale.paymentMethod
    });

    await loadData();
    return true;
  }

  const role = user?.role || "staff";
  const canManage = role === "owner" || role === "manager";

  return (
    <VetCareContext.Provider
      value={{
        products,
        suppliers,
        sales,
        transactions,
        totalStock,
        organization,
        user,
        role,
        canManage,
        isOwner: role === "owner",
        loading,
        error,
        loadData,
        saveProduct,
        deleteProduct,
        saveSupplier,
        addStock,
        recordSale
      }}
    >
      {children}
    </VetCareContext.Provider>
  );
}

export function useVetCare() {
  const context = useContext(VetCareContext);

  if (!context) {
    throw new Error("useVetCare must be used inside VetCareProvider");
  }

  return context;
}
