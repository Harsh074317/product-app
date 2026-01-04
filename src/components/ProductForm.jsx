import { useState, useEffect } from "react";

function ProductForm({ onSave, editProduct }) {
  const [product, setProduct] = useState({
    name: "", price: "", category: "", stock: "", description: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editProduct) setProduct(editProduct);
  }, [editProduct]);

  const validate = () => {
    let e = {};
    if (!product.name) e.name = "Name required";
    if (!product.price) e.price = "Price required";
    if (!product.category) e.category = "Category required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(product);
    setProduct({ name:"", price:"", category:"", stock:"", description:"" });
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>{editProduct ? "Edit Product" : "Add Product"}</h3>

      <input className="input" placeholder="Name"
        value={product.name}
        onChange={e=>setProduct({...product,name:e.target.value})}/>
      <p className="error">{errors.name}</p>

      <input className="input" type="number" placeholder="Price"
        value={product.price}
        onChange={e=>setProduct({...product,price:e.target.value})}/>
      <p className="error">{errors.price}</p>

      <input className="input" placeholder="Category"
        value={product.category}
        onChange={e=>setProduct({...product,category:e.target.value})}/>
      <p className="error">{errors.category}</p>

      <input className="input" type="number" placeholder="Stock"
        value={product.stock}
        onChange={e=>setProduct({...product,stock:e.target.value})}/>

      <textarea className="input" placeholder="Description"
        value={product.description}
        onChange={e=>setProduct({...product,description:e.target.value})}/>

      <button>Save</button>
    </form>
  );
}
export default ProductForm;
