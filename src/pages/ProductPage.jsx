import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import MagneticButton from "../components/Magneticbutton.jsx";

function ProductPage({
  addToCart,
  cart = [],
  increaseQty,
  decreaseQty
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  // ❌ SAFETY FIRST (VERY IMPORTANT FIX)
  if (!product) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>No product found</h2>
        <button onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  // 🔥 STATES (after safety)
  const [size, setSize] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [showViewer, setShowViewer] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  // 🧠 FIND CART ITEM
  const cartItem = cart.find(item => item.id === product.id);
  const qty = cartItem ? cartItem.qty : 0;

  // 🔊 SOUND FUNCTION
  const playSound = () => {
    const audio = new Audio("/click.mp3");
    audio.play();
  };

  return (
    <div>

      {/* NAVBAR */}
      <Navbar cart={cart} />

      {/* NAV */}
      <div style={{ padding: "20px 60px" }}>
        <span className="link" onClick={() => navigate("/")}>
          ← HOME
        </span>
      </div>

      {/* MAIN */}
      <div style={{
        display: "flex",
        gap: "60px",
        padding: "60px"
      }}>

        {/* 🔥 IMAGE SECTION */}
        <div>

          {/* MAIN IMAGE WITH CURSOR ZOOM */}
          <div
            className="zoom-container"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setZoomPos({ x, y });
            }}
            onClick={() => setShowViewer(true)}
          >
            <img
              src={selectedImage}
              alt={product.name}
              className="zoom-img"
              style={{
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
              }}
            />
          </div>

          {/* THUMBNAILS */}
          <div style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px"
          }}>
            {[product.image, product.image, product.image].map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="thumb"
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>

        </div>

        {/* 🔥 DETAILS */}
        <div>

          <h1>{product.name}</h1>
          <h2>₹{product.price}</h2>

          {/* SIZE SELECTOR */}
          <div style={{ marginTop: "20px" }}>
            <p>Select Size</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              {["S", "M", "L", "XL"].map(s => (
                <button
                  key={s}
                  className={`size-btn ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}
          <div style={{
            display: "flex",
            alignItems: "center",
            marginTop: "20px",
            gap: "15px"
          }}>
            <button className="qty-btn" onClick={() => decreaseQty(product.id)}>
              −
            </button>

            <span style={{ fontSize: "18px" }}>{qty}</span>

            <button className="qty-btn" onClick={() => increaseQty(product.id)}>
              +
            </button>
          </div>

          {/* 🔥 MAGNETIC ADD TO BAG */}
          <div style={{ marginTop: "25px" }}>
            <MagneticButton
              onClick={() => {
                playSound();

                if (!size) {
                  alert("Please select size");
                  return;
                }

                addToCart({ ...product, size });

                setShowPopup(true);
                setTimeout(() => setShowPopup(false), 1500);
              }}
            >
              ADD TO BAG
            </MagneticButton>
          </div>

        </div>

      </div>

      {/* 🔥 POPUP */}
      {showPopup && (
        <div className="popup">
          ✔ Added to Bag
        </div>
      )}

      {/* 🔥 FULLSCREEN VIEWER */}
      {showViewer && (
        <div className="viewer" onClick={() => setShowViewer(false)}>
          <img src={selectedImage} alt="" />
        </div>
      )}

    </div>
  );
}

export default ProductPage;