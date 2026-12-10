import { useMemo, useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ProductForm from "../components/ProductForm";
import "./Products.css";

// Stock is displayed from the product's existing batch records.
const getProductStock = product =>
  (product.batches || []).reduce((total, batch) => total + Number(batch.quantity || 0), 0);

export default function Products({ category }) {
  const { products, saveProduct, deleteProduct, canManage } = useVetCare();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const categoryProducts = useMemo(
    () => products.filter(product => !category || product.category === category),
    [products, category]
  );

  // These figures summarize existing records for display only.
  const summary = useMemo(() => {
    const lowStock = categoryProducts.filter(
      product => getProductStock(product) <= product.minStockLevel
    ).length;
    const totalUnits = categoryProducts.reduce(
      (total, product) => total + getProductStock(product),
      0
    );
    return { total: categoryProducts.length, lowStock, totalUnits };
  }, [categoryProducts]);

  // Preserve the existing catalogue search and category filtering behavior.
  const filtered = useMemo(
    () => products.filter(product =>
      (!category || product.category === category) &&
      `${product.name} ${product.brand} ${product.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    ),
    [products, category, search]
  );

  const title = category === "Medicine"
    ? "Medicines"
    : category === "Animal Feed"
      ? "Animal feed"
      : "Products";
  const singular = category === "Medicine"
    ? "medicine"
    : category === "Animal Feed"
      ? "feed item"
      : "product";

  async function handleDelete(product) {
    if (!window.confirm("Delete this product from the catalogue?")) return;
    try {
      await deleteProduct(product.id);
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="products-page">
      <PageHeader
        title={title}
        subtitle={
          category === "Medicine"
            ? "Keep veterinary treatments, brands and medicine stock organised."
            : category === "Animal Feed"
              ? "Manage feed products, pack units and available quantities."
              : "A clear view of every item in your veterinary shop catalogue."
        }
        action={canManage ? (
          <button className="button button-primary" onClick={() => setModal({})}>
            <span aria-hidden="true">＋</span> Add {singular}
          </button>
        ) : null}
      />

      <section className="products-overview" aria-label="Catalogue overview">
        <article className="products-metric">
          <span className="products-metric-icon" aria-hidden="true">▤</span>
          <div className="products-metric-copy">
            <span>Catalogue items</span>
            <strong>{summary.total}</strong>
          </div>
        </article>
        <article className="products-metric">
          <span className="products-metric-icon" aria-hidden="true">▦</span>
          <div className="products-metric-copy">
            <span>Units in stock</span>
            <strong>{summary.totalUnits.toLocaleString()}</strong>
          </div>
        </article>
        <article className="products-metric">
          <span className="products-metric-icon" aria-hidden="true">⌁</span>
          <div className="products-metric-copy">
            <span>Low-stock items</span>
            <strong>{summary.lowStock}</strong>
          </div>
        </article>
      </section>

      <section className="panel products-catalogue" aria-label={`${title} catalogue`}>
        <div className="products-toolbar">
          <div className="products-toolbar-copy">
            <strong>Catalogue</strong>
            <span>Search, review stock levels and manage your items.</span>
          </div>
          <div className="products-toolbar-controls">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by product, brand or category"
            />
            <span className="products-result-count" aria-live="polite">
              {filtered.length} products
            </span>
          </div>
        </div>

        <div className="table-wrap products-table-wrap">
          <table className="products-table">
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Category</th>
                <th scope="col">Brand</th>
                <th scope="col">Unit</th>
                <th scope="col">Purchase</th>
                <th scope="col">Sale price</th>
                <th scope="col">Stock level</th>
                {canManage && <th scope="col">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => {
                const stock = getProductStock(product);
                const isLow = stock <= product.minStockLevel;
                return (
                  <tr key={product.id}>
                    <td>
                      <div className="product-name-cell">
                        <span className="product-monogram" aria-hidden="true">
                          {(product.name || "P").trim().charAt(0)}
                        </span>
                        <span className="product-name-copy">
                          <strong>{product.name}</strong>
                          <small>{product.type || "—"}</small>
                        </span>
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td>{product.brand || "—"}</td>
                    <td>{product.unit}</td>
                    <td><span className="product-price">Rs. {product.purchasePrice}</span></td>
                    <td><span className="product-price">Rs. {product.salePrice}</span></td>
                    <td>
                      <span className={`product-stock ${isLow ? "is-low" : ""}`}>
                        <span className="product-stock-dot" aria-hidden="true" />
                        <strong>{stock}</strong>
                      </span>
                    </td>
                    {canManage && <td>
                      <div className="products-actions">
                        <button
                          className="text-button"
                          type="button"
                          aria-label={`Edit ${product.name} details`}
                          onClick={() => setModal(product)}
                        >
                          Edit
                        </button>
                        <button
                          className="text-button danger-text"
                          type="button"
                          aria-label={`Delete ${product.name}`}
                          onClick={() => handleDelete(product)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>}
                  </tr>
                );
              })}
            </tbody>
          </table>

          {!filtered.length && (
            <div className="products-empty">
              <span className="products-empty-mark" aria-hidden="true">⌕</span>
              <strong>{categoryProducts.length === 0 ? "No products found." : "No matching products."}</strong>
              <p>Try a different search term.</p>
              {categoryProducts.length === 0 && canManage && (
                <button className="button button-primary" onClick={() => setModal({})}>
                  Add {singular}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {modal && canManage && (
        <ProductForm
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={saveProduct}
        />
      )}
    </div>
  );
}
