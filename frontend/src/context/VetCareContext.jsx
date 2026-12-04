import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  getProducts,
  getSuppliers,
  createProduct,
  updateProduct,
  deleteProduct as deleteProductAPI,
  createSupplier,
  updateSupplier,
  receiveStock as receiveStockAPI
} from "../services/api";

const VetCareContext = createContext(null);

export function VetCareProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [sales, setSales] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load real records from MongoDB through the backend
  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [productData, supplierData] = await Promise.all([
        getProducts(),
        getSuppliers()
      ]);

      // Convert MongoDB IDs into the id property used by the UI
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
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Calculate total available stock
  const totalStock = useMemo(
    () => products.reduce(
      (total, product) =>
        total + (product.batches || []).reduce(
          (sum, batch) => sum + Number(batch.quantity || 0),
          0
        ),
      0
    ),
    [products]
  );

  // Create or update a product in MongoDB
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

    if (productId) {
      await updateProduct(productId, productData);
    } else {
      await createProduct(productData);
    }

    await loadData();
  }

  // Delete a product from MongoDB
  async function deleteProduct(id) {
    await deleteProductAPI(id);
    await loadData();
  }

  // Create or update a supplier in MongoDB
  async function saveSupplier(supplier) {
    const supplierId = supplier.id || supplier._id;

    const supplierData = {
      name: supplier.name,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address,
      notes: supplier.notes
    };

    if (supplierId) {
      await updateSupplier(supplierId, supplierData);
    } else {
      await createSupplier(supplierData);
    }

    await loadData();
  }

  // Receive stock and save it in MongoDB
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

  return (
    <VetCareContext.Provider
      value={{
        products,
        suppliers,
        sales,
        transactions,
        totalStock,
        loading,
        error,
        loadData,
        saveProduct,
        deleteProduct,
        saveSupplier,
        addStock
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