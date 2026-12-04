import { useMemo, useState } from "react";
import { useVetCare } from "../context/VetCareContext";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ProductForm from "../components/ProductForm";

export default function Products({ category }) {
  const { products, saveProduct, deleteProduct } = useVetCare();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const filtered = useMemo(() => products.filter(p => (!category || p.category === category) && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [products, category, search]);
  const title = category === "Medicine" ? "Medicines" : category === "Animal Feed" ? "Animal feed" : "Products";
  return <><PageHeader title={title} subtitle="Manage your product catalogue." action={<button className="button button-primary" onClick={()=>setModal({})}>＋ Add product</button>} />
    <section className="panel"><div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Search by product, brand or category" /><span className="muted small-text">{filtered.length} products</span></div>
      <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Brand</th><th>Unit</th><th>Purchase</th><th>Sale price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{filtered.map(p=>{const stock=p.batches.reduce((n,b)=>n+b.quantity,0);return <tr key={p.id}><td><strong>{p.name}</strong><small className="table-sub">{p.type || "—"}</small></td><td>{p.category}</td><td>{p.brand || "—"}</td><td>{p.unit}</td><td>Rs. {p.purchasePrice}</td><td>Rs. {p.salePrice}</td><td><span className={`badge ${stock<=p.minStockLevel?"badge-warning":"badge-success"}`}>{stock}</span></td><td><button className="text-button" onClick={()=>setModal(p)}>Edit</button><button
  className="text-button danger-text"
  onClick={async () => {
    if (window.confirm("Delete this product from the catalogue?")) {
      try {
        await deleteProduct(p.id);
      } catch (error) {
        alert(error.message);
      }
    }
  }}
>
  Delete
</button></td></tr>})}</tbody></table>{!filtered.length&&<div className="empty-state">No products found.</div>}</div>
    </section>{modal&&<ProductForm initial={modal.id?modal:null} onClose={()=>setModal(null)} onSave={saveProduct}/>}</>;
}
