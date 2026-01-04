import ProductCard from "./ProductCard";

function ProductList({ products, view, onEdit }) {
  if (view === "card") {
    return (
      <div className="grid">
        {products.map((p,i)=>(
          <ProductCard key={i} product={p} onEdit={()=>onEdit(i)} />
        ))}
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Price</th><th>Category</th><th>Action</th></tr>
      </thead>
      <tbody>
        {products.map((p,i)=>(
          <tr key={i}>
            <td>{p.name}</td>
            <td>{p.price}</td>
            <td>{p.category}</td>
            <td><button onClick={()=>onEdit(i)}>Edit</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default ProductList;
