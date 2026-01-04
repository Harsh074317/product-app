import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import ViewToggle from "./components/ViewToggle";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);

  useEffect(()=>setFiltered(products),[products]);

  const save = (p) => {
    if (editIndex !== null) {
      const copy = [...products];
      copy[editIndex] = p;
      setProducts(copy);
      setEditIndex(null);
    } else setProducts([...products, p]);
  };

  const search = (text) => {
    setFiltered(products.filter(p =>
      p.name.toLowerCase().includes(text.toLowerCase())
    ));
    setPage(1);
  };

  const paged = filtered.slice((page-1)*5, page*5);

  return (
    <div className="container">
      <Header />
      <SearchBar onSearch={search} />
      <ViewToggle view={view} setView={setView} />
      <ProductForm onSave={save} editProduct={editIndex!==null?products[editIndex]:null}/>
      <ProductList products={paged} view={view} onEdit={setEditIndex}/>
      <Pagination total={filtered.length} page={page} setPage={setPage}/>
    </div>
  );
}
export default App;
