import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parseUnitCost = (costStr) =>
    parseFloat(String(costStr).replace(/[^0-9.]/g, "")) || 0;

  const totalPlantsCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalCartAmount = cartItems.reduce(
    (sum, item) => sum + parseUnitCost(item.cost) * item.quantity,
    0
  );

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({ name: item.name, quantity: item.quantity + 1 })
    );
  };

  const handleDelete = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert("Checkout feature coming soon!");
  };

  return (
    <main className="cart-page-main">
      <div className="cart-summary-banner">
        <div className="cart-total-amount">
          Total Cart Amount: ${totalCartAmount}
        </div>
        <div className="cart-total-plants">
          Total Plants in Cart: {totalPlantsCount}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty-state">
          <p>Your shopping cart is currently empty.</p>
        </div>
      ) : (
        <div className="cart-items-container">
          {cartItems.map((item) => {
            const unitCost = parseUnitCost(item.cost);
            const itemSubtotal = unitCost * item.quantity;

            return (
              <div key={item.name} className="cart-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-card-img"
                />
                <div className="cart-card-body">
                  <h3 className="cart-card-title">{item.name}</h3>
                  <div className="cart-card-unit">${unitCost}</div>

                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleDecrement(item)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      &minus;
                    </button>
                    <span className="qty-number">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => handleIncrement(item)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-card-subtotal">
                    Total: ${itemSubtotal}
                  </div>

                  <button
                    type="button"
                    className="delete-item-btn"
                    onClick={() => handleDelete(item.name)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
        <button
          type="button"
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>
    </main>
  );
}

export default CartItem;