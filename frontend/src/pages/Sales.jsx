import { useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SaleForm from "../components/SaleForm";
export default function Sales() {
  const { sales, products, recordSale }=useVetCare(); const [open,setOpen]=useState(false);
  const total=sales.reduce((n,s)=>n+s.totalAmount,0);
  return <><PageHeader title="Sales" subtitle="Record simple shop sales and review sales history." action={<button className="button button-primary" onClick={()=>setOpen(true)}>＋ Record sale</button>}/><div className="stats-grid stats-grid-compact"><div className="mini-stat"><span>Total recorded sales</span><strong>{sales.length}</strong></div><div className="mini-stat"><span>Total sales value</span><strong>Rs. {total.toLocaleString()}</strong></div></div><section className="panel"><div className="panel-heading"><div><h2>Sales history</h2><p>Recorded transactions</p></div></div><div className="table-wrap"><table><thead><tr><th>Sale ID</th><th>Date</th><th>Products</th><th>Payment</th><th className="align-right">Total</th></tr></thead><tbody>{sales.map(s=><tr key={s.id}><td><strong>{s.id}</strong></td><td>{s.date}</td><td>{s.items.map(i=>`${i.productName} × ${i.quantity}`).join(", ")}</td><td>{s.paymentMethod}</td><td className="align-right">Rs. {s.totalAmount.toLocaleString()}</td></tr>)}</tbody></table></div></section>{open&&<SaleForm products={products} onClose={()=>setOpen(false)} onSave={recordSale}/>}</>;
}
