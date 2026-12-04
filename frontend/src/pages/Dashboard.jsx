import { Link } from "react-router-dom";
import { useVetCare } from "../context/VetCareContext";
import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
  const { products, suppliers, sales, totalStock } = useVetCare();
  const lowStock = products.filter(p => p.batches.reduce((n, b) => n + b.quantity, 0) <= p.minStockLevel);
  const today = new Date().toISOString().slice(0, 10);
  const todaySales = sales.filter(s => s.date === today).reduce((n, s) => n + s.totalAmount, 0);
  return <><PageHeader title="Dashboard" subtitle="A quick overview of your veterinary shop." />
    <div className="stats-grid">
      <StatCard label="Total products" value={products.length} helper="Active catalogue" icon="▦" />
      <StatCard label="Total stock units" value={totalStock} helper="Across all batches" icon="▤" tone="blue" />
      <StatCard label="Low stock items" value={lowStock.length} helper="At or below minimum level" icon="!" tone="orange" />
      <StatCard label="Today's sales" value={`Rs. ${todaySales.toLocaleString()}`} helper={`${sales.length} recorded sales total`} icon="↗" tone="purple" />
    </div>
    <div className="dashboard-grid"><section className="panel"><div className="panel-heading"><div><h2>Low stock alerts</h2><p>Products that need replenishment</p></div><Link to="/inventory" className="text-link">View inventory →</Link></div>{lowStock.length ? <div className="alert-list">{lowStock.map(p => <div className="alert-row" key={p.id}><div><strong>{p.name}</strong><small>{p.category}</small></div><span className="badge badge-warning">{p.batches.reduce((n,b)=>n+b.quantity,0)} left</span></div>)}</div> : <div className="empty-state">All products are above their minimum stock level.</div>}</section>
    <section className="panel"><div className="panel-heading"><div><h2>Shop snapshot</h2><p>Current management records</p></div></div><div className="snapshot-row"><span>Medicines</span><strong>{products.filter(p=>p.category==="Medicine").length}</strong></div><div className="snapshot-row"><span>Animal feed</span><strong>{products.filter(p=>p.category==="Animal Feed").length}</strong></div><div className="snapshot-row"><span>Supplements</span><strong>{products.filter(p=>p.category==="Supplement").length}</strong></div><div className="snapshot-row"><span>Suppliers</span><strong>{suppliers.length}</strong></div><div className="snapshot-row"><span>Sales records</span><strong>{sales.length}</strong></div></section></div>
    <section className="panel"><div className="panel-heading"><div><h2>Recent sales</h2><p>Latest recorded transactions</p></div><Link to="/sales" className="text-link">All sales →</Link></div><div className="table-wrap"><table><thead><tr><th>Sale ID</th><th>Date</th><th>Items</th><th>Payment</th><th className="align-right">Total</th></tr></thead><tbody>{sales.slice(0,5).map(s=><tr key={s.id}><td className="strong-cell">{s.id}</td><td>{s.date}</td><td>{s.items.map(i=>i.productName).join(", ")}</td><td>{s.paymentMethod}</td><td className="align-right">Rs. {s.totalAmount.toLocaleString()}</td></tr>)}</tbody></table></div></section>
  </>;
}
