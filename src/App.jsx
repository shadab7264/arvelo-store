import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Home from "./pages/Home.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CartPage from "./pages/CartPage.jsx";

import CustomCursor from "./components/CustomCursor.jsx";
import Loader from "./components/Loader.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  // FETCH PRODUCTS
  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then(res => setProducts(res.data))
      .catch(() => {
        setProducts([
          {
            id: 1,
            name: "Premium Hoodie",
            price: 1999,
            image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
          }
        ]);
      });
  }, []);

  // SAFE LOADER (NO STUCK ISSUE)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // CART LOGIC
  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
  };

  const decreaseQty = (id) => {
    const exist = cart.find(item => item.id === id);
    if (!exist) return;

    if (exist.qty === 1) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id
          ? { ...item, qty: item.qty - 1 }
          : item
      ));
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">

        {/* LOADER */}
        {loading && <Loader />}

        {/* MAIN APP */}
        {!loading && (
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >

            <Routes location={location}>

              <Route
                path="/"
                element={
                  <Home
                    products={products}
                    cart={cart}
                    addToCart={addToCart}
                  />
                }
              />

              <Route
  path="/product"
  element={
    <ProductPage
      addToCart={addToCart}
      cart={cart}
      increaseQty={increaseQty}
      decreaseQty={decreaseQty}
    />
  }
/>

              <Route
                path="/cart"
                element={
                  <CartPage
                    cart={cart}
                    increaseQty={increaseQty}
                    decreaseQty={decreaseQty}
                    removeItem={removeItem}
                  />
                }
              />

            </Routes>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}

export default App;