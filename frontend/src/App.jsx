
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/foods")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch food items");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Food Data:", data);
        setFoodItems(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setError("Unable to load food items. Please check the backend.");
        setLoading(false);
      });
  }, []);

  const addToCart = (food) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  const deliveryCharge = cart.length > 0 ? 30 : 0;
  const grandTotal = subtotal + deliveryCharge;

  const placeOrder = () => {
    alert("Your order has been placed successfully!");
    setCart([]);
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Foodie Spot</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#cart">Cart ({cartCount})</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Delicious Food Delivered Fast!</h1>
            <p>
              Order your Favourite food from our Restaurant.
            </p>
            <a href="#menu" className="order-now">
              Order Now
            </a>
          </div>

          <div className="hero-foods">
            <span>🍔</span>
            <span>🍕</span>
            <span>🍟</span>
          </div>
        </div>
      </section>

      <main className="main-content">

        <section id="menu">
          <h2 className="heading">Our Food Menu</h2>

          {loading && (
            <p className="empty-message">Loading food items...</p>
          )}

          {error && (
            <p className="empty-message">{error}</p>
          )}

          {!loading && !error && foodItems.length === 0 && (
            <p className="empty-message">
              No food items available.
            </p>
          )}

          <div className="food-container">
            {foodItems.map((food) => (
              <div className="food-card" key={food.id}>

                <div className="food-image">
                  <span>{food.emoji || "🍽️"}</span>
                </div>

                <h3>{food.name}</h3>

                <p className="category">
                  {food.category || "Food"}
                </p>

                <p className="price">
                  ₹{Number(food.price).toFixed(2)}
                </p>

                <button onClick={() => addToCart(food)}>
                  Add to Cart
                </button>

              </div>
            ))}
          </div>
        </section>

        <section className="bill-summary">
          <h2>Bill Summary</h2>

          <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
          <p>Delivery Charge: ₹{deliveryCharge.toFixed(2)}</p>

          <hr />

          <h3>Grand Total: ₹{grandTotal.toFixed(2)}</h3>
        </section>

        <section className="cart" id="cart">
          <h2>🛒 Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="empty-message">
              Your cart is Empty!
            </p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{(Number(item.price) * item.quantity).toFixed(2)}
                </span>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>
            ))
          )}

          <button
            className="place-order"
            disabled={cart.length === 0}
            onClick={placeOrder}
          >
            Place Order
          </button>
        </section>

      </main>

      <footer>
        <p>© 2026 Foodie Spot | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;
[{"id":1,"name":"Chicken Burger","price":"150.00","category":"Burger","emoji":"🍔"},{"id":2,"name":"Cheese Pizza","price":"250.00","category":"Pizza","emoji":"🍕"},{"id":3,"name":"French Fries","price":"100.00","category":"Snacks","emoji":"🍟"},{"id":4,"name":"Chicken Briyani","price":"180.00","category":"Briyani","emoji":"🍗"}]