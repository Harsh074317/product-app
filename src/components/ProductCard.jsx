function ProductCard({ product, onEdit }) {
  return (
    <div className="product-card">
      <h4>{product.name}</h4>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <button onClick={onEdit}>Edit</button>
    </div>
  );
}
export default ProductCard;
