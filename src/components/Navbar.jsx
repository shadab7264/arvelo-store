import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ cart = [] }) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  // SCROLL DETECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className={`nav ${scrolled ? "nav-scrolled" : ""}`}>

      {/* LOGO */}
      <h2 onClick={() => navigate("/")}>
        ARVELO
      </h2>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", gap: "25px" }}>
        <span className="link" onClick={() => navigate("/")}>
          HOME
        </span>

        <span className="link" onClick={() => navigate("/cart")}>
          CART ({totalQty})
        </span>
      </div>

    </div>
  );
}

export default Navbar;