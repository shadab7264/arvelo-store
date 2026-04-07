import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

function Home({ products = [], addToCart, cart = [] }) {
  const navigate = useNavigate();

  return (
    <div>

      {/* NAVBAR */}
      <Navbar cart={cart} />

      {/* HERO SECTION */}
      <div
        className="hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d')"
        }}
      >

        {/* OVERLAY */}
        <div className="hero-overlay" />

        {/* ANIMATED TEXT */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>ARVELO</h1>
          <p>ART. CRAFT. FORM</p>
        </motion.div>

      </div>

      {/* PRODUCTS SECTION */}
      <div className="grid">

        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: i * 0.1
            }}
          >
            <ProductCard
              product={p}
              addToCart={addToCart}
              cart={cart}
            />
          </motion.div>
        ))}

      </div>

    </div>
  );
}

export default Home;