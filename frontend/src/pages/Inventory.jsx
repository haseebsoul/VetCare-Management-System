import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
export default function Inventory() {
  const { products } = useVetCare();
  return <><PageHeader title="Inventory" subtitle="Current available quantities and replenishment levels."/><section className="panel"><div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Available</th><th>Minimum level</th><th>Status</th></tr></thead><tbody>{products.map(p=>{const qty=p.batches.reduce((n,b)=>n+b.quantity,0);const low=qty<=p.minStockLevel;return <tr key={p.id}><td><strong>{p.name}</strong></td><td>{p.category}</td><td>{qty} {p.unit}</td><td>{p.minStockLevel}</td><td><span className={`badge ${low?"badge-warning":"badge-success"}`}>{low?"Low stock":"In stock"}</span></td></tr>})}</tbody></table></div></section></>;
}
