import { useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SupplierForm from "../components/SupplierForm";
export default function Suppliers() {
  const { suppliers, saveSupplier }=useVetCare(); const [modal,setModal]=useState(null);
  return <><PageHeader title="Suppliers" subtitle="Manage the businesses that supply your shop." action={<button className="button button-primary" onClick={()=>setModal({})}>＋ Add supplier</button>}/><div className="supplier-grid">{suppliers.map(s=><article className="panel supplier-card" key={s.id}><div className="supplier-avatar">{s.name.charAt(0)}</div><h3>{s.name}</h3><p>{s.address||"Address not provided"}</p><div className="supplier-detail">☎ {s.phone}</div><div className="supplier-detail">✉ {s.email||"No email"}</div><button className="button button-light button-small" onClick={()=>setModal(s)}>Edit supplier</button></article>)}</div>{modal&&<SupplierForm initial={modal.id?modal:null} onClose={()=>setModal(null)} onSave={saveSupplier}/>}</>;
}
