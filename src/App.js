import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Landing from "./pages/Landing";
import CarDetails from "./pages/CarDetails";
import Cart from "./pages/Cart";
import Purchase from "./pages/Purchase";
import AuthGate from "./pages/AuthGate";
// auth pages removed

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (car) => {
    setCart([...cart, car]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
  <Route path="/auth" element={<AuthGate />} />

        <Route path="/car/:id" element={<CarDetails addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="/purchase/:id" element={<Purchase />} />
      </Routes>
    </>
  );
}