import { useState } from "react";

import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import TopSellingSection from "./components/TopSellingSection";
import ReviewSection from "./components/ReviewSection";
import BestPlantSection from "./components/BestPlantSection";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

const App = () => {

  const [cartItems, setCartItems] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [cartOpen, setCartOpen] =
    useState(false);

  const handleAddToCart = (plant) => {

    const exists = cartItems.find(
      (item) => item.id === plant.id
    );

    if (exists) {
      alert("Plant already added to cart 🌱");
      return;
    }

    setCartItems((prev) => [
      ...prev,
      plant,
    ]);

    setCartOpen(true);
  };

  const handleRemove = (id) => {

    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

  };

  return (
    <div className="bg-[#1B2316] text-white overflow-x-hidden min-h-screen">

      <Navbar
        cartItems={cartItems}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setCartOpen={setCartOpen}
      />

      <HeroBanner />

      <TopSellingSection
        handleAddToCart={handleAddToCart}
        searchTerm={searchTerm}
      />

      <ReviewSection />

      <BestPlantSection />

      <Footer />

      <CartDrawer
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        cartItems={cartItems}
        handleRemove={handleRemove}
      />

    </div>
  );
};

export default App;