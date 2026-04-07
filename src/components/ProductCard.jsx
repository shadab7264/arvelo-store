import { useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart, cart = [] }) {
  const navigate = useNavigate();

  const cartItem = cart.find(item => item.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="card">

      {/* CLICKABLE IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/product", { state: product })}
      />

      <div style={{ padding: "20px", textAlign: "center" }}>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>

        <p>Qty: {qty}</p>

        <button className="btn" onClick={() => addToCart(product)}>
          ADD TO BAG
        </button>
      </div>

    </div>
  );
}

export default ProductCard;