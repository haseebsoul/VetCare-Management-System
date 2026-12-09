import { useMemo, useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SaleForm from "../components/SaleForm";
import "./Commercial.css";

const formatCurrency = value =>
  `Rs. ${Number(value || 0).toLocaleString("en-PK", {
    maximumFractionDigits: 2
  })}`;

const formatDate = value => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-PK", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(date);
};

// Group batch-split sale lines so the history reads as one product entry.
const summarizeItems = items => {
  const quantitiesByProduct = new Map();

  (items || []).forEach(item => {
    const name = item.productName || "Product";
    quantitiesByProduct.set(
      name,
      (quantitiesByProduct.get(name) || 0) + Number(item.quantity || 0)
    );
  });

  return Array.from(quantitiesByProduct.entries())
    .map(([name, quantity]) => `${name} × ${quantity}`)
    .join(", ");
};

export default function Sales() {
  const {
    sales = [],
    products = [],
    loading,
    error,
    recordSale
  } = useVetCare();

  const [showSaleForm, setShowSaleForm] = useState(false);
  const [search, setSearch] = useState("");

  const salesList = useMemo(
    () => (Array.isArray(sales) ? sales : []),
    [sales]
  );
  const productList = useMemo(
    () => (Array.isArray(products) ? products : []),
    [products]
  );

  const saleableProducts = useMemo(
    () =>
      productList.filter(product =>
        product.isActive !== false &&
        (product.batches || []).some(batch => Number(batch.quantity || 0) > 0)
      ),
    [productList]
  );

  const totalRevenue = salesList.reduce(
    (total, sale) => total + Number(sale.totalAmount || 0),
    0
  );

  const unitsSold = salesList.reduce(
    (total, sale) =>
      total + (sale.items || []).reduce(
        (itemTotal, item) => itemTotal + Number(item.quantity || 0),
        0
      ),
    0
  );

  const filteredSales = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return salesList;

    return salesList.filter(sale => {
      const saleNumber = String(sale.saleNumber || sale.id || "").toLowerCase();
      const paymentMethod = String(sale.paymentMethod || "").toLowerCase();
      const productNames = (sale.items || [])
        .map(item => item.productName || "")
        .join(" ")
        .toLowerCase();

      return (
        saleNumber.includes(query) ||
        paymentMethod.includes(query) ||
        productNames.includes(query)
      );
    });
  }, [salesList, search]);

  return (
    <main className="commerce-page sales-page">
      <PageHeader
        title="Sales"
        subtitle="Record shop sales, review transactions and track revenue."
        action={
          <button
            className="button button-primary"
            type="button"
            onClick={() => setShowSaleForm(true)}
            disabled={loading || saleableProducts.length === 0}
            title={
              saleableProducts.length === 0
                ? "Receive stock before recording a sale"
                : "Record a new sale"
            }
          >
            <span aria-hidden="true">＋</span> Record sale
          </button>
        }
      />

      {error && (
        <div className="commerce-feedback is-error" role="alert">
          {error}
        </div>
      )}

      <section className="commerce-metrics" aria-label="Sales overview">
        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">▤</span>
          <div>
            <span>Recorded sales</span>
            <strong>{salesList.length.toLocaleString()}</strong>
            <small>Saved sales transactions</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">Rs.</span>
          <div>
            <span>Total sales value</span>
            <strong>{formatCurrency(totalRevenue)}</strong>
            <small>Combined value of recorded sales</small>
          </div>
        </article>

        <article className="commerce-metric">
          <span className="commerce-metric-icon" aria-hidden="true">↗</span>
          <div>
            <span>Units sold</span>
            <strong>{unitsSold.toLocaleString()}</strong>
            <small>Units deducted from stock batches</small>
          </div>
        </article>
      </section>

      {saleableProducts.length === 0 && !loading && (
        <div className="sales-stock-notice" role="status">
          <strong>No saleable stock available</strong>
          <p>Receive stock for an active product before recording a sale.</p>
        </div>
      )}

      <section className="commerce-panel">
        <div className="commerce-panel-heading">
          <div>
            <h2>Sales history</h2>
            <p>Each saved transaction is recorded against the stock batches it consumed.</p>
          </div>
          <span className="commerce-count">
            {salesList.length} {salesList.length === 1 ? "transaction" : "transactions"}
          </span>
        </div>

        <div className="commerce-toolbar">
          <label className="commerce-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search sale number, product or payment"
              aria-label="Search sales history"
            />
          </label>
        </div>

        {loading && salesList.length === 0 ? (
          <div className="commerce-empty">
            <span className="commerce-empty-mark" aria-hidden="true">…</span>
            <strong>Loading sales history</strong>
            <p>Retrieving saved transactions from the database.</p>
          </div>
        ) : filteredSales.length > 0 ? (
          <div className="table-wrap commerce-sales-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sale reference</th>
                  <th>Date</th>
                  <th>Products</th>
                  <th>Payment</th>
                  <th className="align-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map(sale => (
                  <tr key={sale.id || sale._id || sale.saleNumber}>
                    <td>
                      <strong>{sale.saleNumber || sale.id || "Sale"}</strong>
                    </td>
                    <td>{formatDate(sale.createdAt || sale.date)}</td>
                    <td className="commerce-sale-items">
                      {summarizeItems(sale.items)}
                    </td>
                    <td>
                      <span className="commerce-payment-label">
                        {sale.paymentMethod || "—"}
                      </span>
                    </td>
                    <td className="align-right commerce-sale-total">
                      {formatCurrency(sale.totalAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="commerce-empty">
            <span className="commerce-empty-mark" aria-hidden="true">↗</span>
            <strong>
              {search ? "No matching sales" : "No sales recorded yet"}
            </strong>
            <p>
              {search
                ? "Try another search term to find a recorded transaction."
                : "Record your first sale to create a transaction and automatically deduct stock using FIFO batch order."}
            </p>
            {!search && saleableProducts.length > 0 && (
              <button
                className="button button-primary"
                type="button"
                onClick={() => setShowSaleForm(true)}
              >
                Record first sale
              </button>
            )}
          </div>
        )}
      </section>

      {showSaleForm && (
        <SaleForm
          products={saleableProducts}
          onClose={() => setShowSaleForm(false)}
          onSave={recordSale}
        />
      )}
    </main>
  );
}
