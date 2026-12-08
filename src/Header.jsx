import React from "react";
import { useSelector } from "react-redux";
import "./ProductList.css";

function Header({ onHomeClick, onCartClick, onPlantsClick }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="navbar">
      <div
        className="navbar-brand"
        onClick={onHomeClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onHomeClick()}
      >
        <div className="brand-logo" aria-hidden="true">
          🌱
        </div>
        <div>
          <div className="brand-name">Paradise Nursery</div>
          <div className="brand-tagline">Where Green Meets Serenity</div>
        </div>
      </div>

      <nav className="navbar-nav">
        <button
          type="button"
          className="nav-link-btn"
          onClick={onPlantsClick}
        >
          Plants
        </button>
      </nav>

      <div className="navbar-cart">
        <button
          type="button"
          className="cart-btn"
          onClick={onCartClick}
          aria-label={`Shopping cart with ${totalItems} items`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width="42"
            height="42"
          >
            <circle cx="80" cy="216" r="13" fill="#ffffff" />
            <circle cx="184" cy="216" r="13" fill="#ffffff" />
            <path
              d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
              fill="none"
              stroke="#ffffff"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="13"
            />
          </svg>
          <span className="cart-count">{totalItems}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;