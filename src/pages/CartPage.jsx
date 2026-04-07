import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function CartPage({ cart = [], increaseQty, decreaseQty, removeItem }) {
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div>

      <Navbar cart={cart} />

      <div style={{ padding: "20px 60px" }}>
        <span className="link" onClick={() => navigate("/")}>
          ← CONTINUE SHOPPING
        </span>
      </div>

      <div style={{ padding: "60px" }}>

        <h1>SHOPPING BAG</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map(item => (
            <div key={item.id} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 0",
              borderBottom: "1px solid #eee"
            }}>

              {/* PRODUCT INFO */}
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              {/* QUANTITY CONTROLS */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <button onClick={() => decreaseQty(item.id)}>-</button>

                <span style={{ margin: "0 15px" }}>
                  {item.qty}
                </span>

                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              {/* REMOVE */}
              <button
                style={{ color: "red" }}
                onClick={() => removeItem(item.id)}
              >
                REMOVE
              </button>

            </div>
          ))
        )}

        {/* TOTAL */}
        <h2 style={{ marginTop: "30px" }}>
          TOTAL: ₹{total}
        </h2>

        <button className="btn" style={{ marginTop: "20px" }}>
          CHECKOUT
        </button>

      </div>

    </div>
  );
}

export default CartPage;