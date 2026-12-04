import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
export default function StockHistory() {
  const { transactions } = useVetCare();
  return <><PageHeader title="Stock history" subtitle="A record of incoming and outgoing inventory."/><section className="panel"><div className="table-wrap"><table><thead><tr><th>Date</th><th>Product</th><th>Transaction</th><th>Batch</th><th>Direction</th><th>Quantity</th></tr></thead><tbody>{transactions.map(t=><tr key={t.id}><td>{t.date}</td><td><strong>{t.productName}</strong></td><td>{t.type}</td><td>{t.batchNumber}</td><td><span className={`badge ${t.direction==="IN"?"badge-success":"badge-warning"}`}>{t.direction}</span></td><td>{t.quantity}</td></tr>)}</tbody></table></div>{!transactions.length&&<div className="empty-state">No stock transactions yet. Receive stock or record a sale to see history.</div>}</section></>;
}
