import React, { useState, useContext, useEffect } from "react";
import { useHistory } from "react-router-dom";
import ShoppingContext from "./Shopping/shoppingContext";
import "./Orders.css";
import { NumericFormat } from "react-number-format";

const Orders = () => {
  const shoppingContext = useContext(ShoppingContext);
  const { user } = shoppingContext || {};
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const history = useHistory();

  useEffect(() => {
    const loadOrders = () => {
      try {
        // If no user is logged in, show no orders
        if (!user || !user.email) {
          setOrders([]);
          setLoading(false);
          return;
        }

        // Create a user-specific key for localStorage
        const userOrdersKey = `userOrders_${user.email}`;
        
        // Get user-specific orders from localStorage
        const savedOrders = JSON.parse(
          localStorage.getItem(userOrdersKey) || "[]"
        );

        // Check if there's a recent order (from successful payment)
        const recentOrder = localStorage.getItem("recentOrder");
        if (recentOrder) {
          const orderData = JSON.parse(recentOrder);

          // Only add the order if it belongs to the current user
          if (orderData.user === user.email) {
            // Check if this order is already in the list
            const orderExists = savedOrders.some(
              (order) => order.id === orderData.id
            );

            if (!orderExists) {
              savedOrders.unshift(orderData); // Add to beginning of array
              localStorage.setItem(userOrdersKey, JSON.stringify(savedOrders));
            }
          }

          // Clear the recent order flag
          localStorage.removeItem("recentOrder");
        }

        setOrders(savedOrders);
      } catch (error) {
        console.error("Error loading orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    // Small delay to simulate loading
    setTimeout(loadOrders, 500);
  }, [user]); // Re-run when user changes

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleContinueShopping = () => {
    history.push("/");
  };

  // If user is not logged in, show login prompt
  if (!user) {
    return (
      <div className="orders">
        <div className="orders_container">
          <div className="orders_empty">
            <div className="empty_state">
              <h2>Please sign in to view your orders</h2>
              <p>You need to be logged in to see your order history.</p>
              <button
                className="continue_shopping_btn"
                onClick={() => history.push("/login")}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="orders">
        <div className="orders_container">
          <h1>Loading your orders...</h1>
          <div className="orders_loading">
            <div className="loading_spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="orders_container">
        <div className="orders_header">
          <h1>Your Orders</h1>
          {user && <p>Hello {user.displayName || user.email}!</p>}
        </div>

        {orders.length === 0 ? (
          <div className="orders_empty">
            <div className="empty_state">
              <h2>No orders yet</h2>
              <p>When you place your first order, it will appear here.</p>
              <button
                className="continue_shopping_btn"
                onClick={handleContinueShopping}
              >
                Start Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="orders_list">
            {orders.map((order) => (
              <div key={order.id} className="order_item">
                <div className="order_header">
                  <div className="order_info">
                    <h3>Order #{order.id.slice(-8).toUpperCase()}</h3>
                    <p className="order_date">{formatDate(order.timestamp)}</p>
                    <p className="order_status">
                      <span className={`status ${order.status}`}>
                        {order.status === "completed"
                          ? "✓ Completed"
                          : order.status === "processing"
                          ? "⏳ Processing"
                          : "📦 Delivered"}
                      </span>
                    </p>
                  </div>
                  <div className="order_total">
                    <NumericFormat
                      renderText={(value) => <h3>{value}</h3>}
                      decimalScale={2}
                      value={order.total}
                      displayType={"text"}
                      thousandSeparator={true}
                      prefix={"$"}
                    />
                  </div>
                </div>

                <div className="order_items">
                  <h4>Items ({order.items.length}):</h4>
                  <div className="items_grid">
                    {order.items.map((item, index) => (
                      <div key={index} className="order_product">
                        <div className="product_image">
                          <img
                            src={item.image || "/placeholder-image.png"}
                            alt={item.title}
                            onError={(e) => {
                              e.target.src =
                                "https://via.placeholder.com/100x100?text=No+Image";
                            }}
                          />
                        </div>
                        <div className="product_details">
                          <h5>{item.title}</h5>
                          <p className="product_price">
                            <NumericFormat
                              renderText={(value) => <span>{value}</span>}
                              decimalScale={2}
                              value={item.price}
                              displayType={"text"}
                              thousandSeparator={true}
                              prefix={"$"}
                            />
                          </p>
                          <p className="product_quantity">Qty: 1</p>
                          {item.rating && (
                            <div className="product_rating">
                              {Array(Math.floor(item.rating))
                                .fill()
                                .map((_, i) => (
                                  <span key={i}>⭐</span>
                                ))}
                              <span className="rating_text">
                                ({item.rating})
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order_actions">
                  <button className="track_order_btn">Track Package</button>
                  <button className="reorder_btn">Buy Again</button>
                  <button className="invoice_btn">Download Invoice</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="orders_footer">
          <button
            className="continue_shopping_btn"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Orders;