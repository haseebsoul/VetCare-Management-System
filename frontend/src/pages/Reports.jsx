import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
export default function Reports() {
  const { products, sales, totalStock }=useVetCare();
  const salesTotal=sales.reduce((n,s)=>n+s.totalAmount,0);
  const expired=products.flatMap(p=>p.batches).filter(b=>b.expiryDate&&new Date(b.expiryDate)<new Date()).length;
  return <><PageHeader title="Reports" subtitle="A simple summary of sales and inventory performance."/><div className="stats-grid"><div className="stat-card"><div className="stat-label">Sales value</div><div className="stat-value">Rs. {salesTotal.toLocaleString()}</div><div className="stat-helper">All demo sales records</div></div><div className="stat-card"><div className="stat-label">Stock units</div><div className="stat-value">{totalStock}</div><div className="stat-helper">Across all products</div></div><div className="stat-card"><div className="stat-label">Products</div><div className="stat-value">{products.length}</div><div className="stat-helper">In product catalogue</div></div><div className="stat-card"><div className="stat-label">Expired batches</div><div className="stat-value">{expired}</div><div className="stat-helper">Based on current date</div></div></div><section className="panel"><h2>Category summary</h2>{["Medicine","Animal Feed","Supplement","Other"].map(category=><div className="snapshot-row" key={category}><span>{category}</span><strong>{products.filter(p=>p.category===category).length} products</strong></div>)}</section></>;
}
