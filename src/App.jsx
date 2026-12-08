import React, { useState } from "react";
import Header from "./Header";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

function App() {
  // "landing" | "products" | "cart"
  const [activeView, setActiveView] = useState("landing");

  return (
    <div className="app-shell">
      {activeView === "landing" ? (
        <section className="landing-hero">
          <div className="landing-bg" />
          <div className="landing-overlay">
            <div className="landing-left">
              <h1>Welcome To Paradise Nursery</h1>
              <div className="landing-rule" />
              <p className="landing-tagline">Where Green Meets Serenity</p>
              <button
                type="button"
                className="get-started-btn"
                onClick={() => setActiveView("products")}
              >
                Get Started
              </button>
            </div>

            <div className="landing-right">
              <p className="about-lead">
                Welcome to Paradise Nursery, where green meets serenity!
              </p>
              <p>
                At Paradise Nursery, we are passionate about bringing nature
                closer to you. Our mission is to provide a wide range of
                high-quality plants that not only enhance the beauty of your
                surroundings but also contribute to a healthier and more
                sustainable lifestyle. From air-purifying plants to aromatic
                fragrant ones, we have something for every plant enthusiast.
              </p>
              <p>
                Our team of experts is dedicated to ensuring that each plant
                meets our strict standards of quality and care. Whether
                you&apos;re a seasoned gardener or just starting your green
                journey, we&apos;re here to support you every step of the way.
              </p>
              <p>
                Join us in our mission to create a greener, healthier world.
                Visit Paradise Nursery today and experience the beauty of nature
                right at your doorstep.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="storefront-view">
          <Header
            onHomeClick={() => setActiveView("landing")}
            onCartClick={() => setActiveView("cart")}
            onPlantsClick={() => setActiveView("products")}
          />

          {activeView === "products" ? (
            <ProductList />
          ) : (
            <CartItem onContinueShopping={() => setActiveView("products")} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;