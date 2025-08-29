import { useEffect, useState, useContext } from "react";
import { Link, useHistory } from "react-router-dom";
import axios from "../components/axios";
import ShoppingContext from "./Shopping/shoppingContext";
import CheckoutProducts from "./CheckoutProducts";
import "./Payment.css";
import { NumericFormat } from "react-number-format";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const Payment = () => {
  const shoppingContext = useContext(ShoppingContext);
  const { basket, user, getBasketTotal, clearBasket } = shoppingContext || {};
  const [succeeded, setSucceeded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [disabled, setDisabled] = useState(true);
  const [clientSecret, setClientSecret] = useState("");
  const [backendAvailable, setBackendAvailable] = useState(true);
  const history = useHistory();
  const stripe = useStripe();
  const elements = useElements();
  const TEST_CLIENT_SECRET =
    "sk_test_51RO202GgBuZH9yc1ff2JbslHQzT1momeXcnes9kqKWPuRH1XjeYbQDNnYLk052COdD2tK6wsbx442OQSgJt3P1Be00VqipukW2";

  const saveOrderToHistory = (paymentData = {}) => {
    try {
      const order = {
        id:
          paymentData.id ||
          `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now(),
        items: basket.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          image: item.image,
          rating: item.rating,
          description: item.description,
        })),
        total: getBasketTotal(basket),
        status: "completed",
        user: user?.email || "guest@example.com",
        paymentMethod: "Card",
        paymentId: paymentData.id || "test_payment",
        deliveryAddress: {
          email: user?.email || "guest@example.com",
          address: "123 React Lane, Pretoria, SA",
        },
        itemCount: basket.length,
      };

      localStorage.setItem("recentOrder", JSON.stringify(order));

      console.log("Order saved to history:", order);

      if (clearBasket) {
        clearBasket();
      }
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  useEffect(() => {
    const getClientSecret = async () => {
      try {
        if (!basket || basket.length === 0) {
          setError("Your basket is empty");
          return;
        }

        const amount = Math.round(getBasketTotal(basket) * 100);
        if (amount <= 0) {
          setError("Invalid order amount");
          return;
        }

        console.log(`Attempting to create payment intent for $${amount / 100}`);

        const response = await axios({
          method: "post",
          url: "/payments/create",
          data: { total: amount },
          timeout: 5000, // 5 second timeout
        });

        if (!response.data.clientSecret) {
          throw new Error("No client secret received from backend");
        }

        setClientSecret(response.data.clientSecret);
        setBackendAvailable(true);
        console.log("Successfully connected to backend");
      } catch (error) {
        console.error("Backend connection failed:", error);
        setBackendAvailable(false);

        if (error.code === "ERR_NETWORK" || error.code === "ECONNREFUSED") {
          console.warn("Backend not available, using test mode");
          setError("");
          setClientSecret(TEST_CLIENT_SECRET);
        } else {
          setError(
            error.response?.data?.error ||
              error.message ||
              "Could not connect to payment service"
          );
        }
      }
    };

    getClientSecret();
  }, [basket, getBasketTotal]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      setError("Stripe is not loaded");
      return;
    }

    if (!clientSecret) {
      setError("Payment system not ready");
      return;
    }

    if (!basket || basket.length === 0) {
      setError("Your basket is empty");
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        throw new Error("Card element not found");
      }

      if (!backendAvailable) {
        console.log("Test mode: Simulating payment...");

        await new Promise((resolve) => setTimeout(resolve, 2000));

        const cardComplete = !disabled;
        if (cardComplete) {
          setSucceeded(true);
          setError(null);
          console.log("Test payment successful");

          // Save order to history
          saveOrderToHistory({
            id: `test_${Date.now()}`,
            status: "succeeded",
          });

          // Redirect after success
          setTimeout(() => {
            history.push("/orders");
          }, 2000);
        } else {
          throw new Error(
            "Please enter valid card details (use 4242 4242 4242 4242 for testing)"
          );
        }
        return;
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: user?.displayName || "Guest Customer",
              email: user?.email || "guest@example.com",
            },
          },
        }
      );

      if (error) {
        throw error;
      }

      if (paymentIntent.status === "succeeded") {
        setSucceeded(true);
        setError(null);
        console.log("Payment successful:", paymentIntent.id);

        // Save order to history
        saveOrderToHistory(paymentIntent);

        // Redirect to orders page
        setTimeout(() => {
          history.push("/orders");
        }, 2000);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError(err.message || "Payment failed");
    } finally {
      setProcessing(false);
    }
  };

  const handleChange = (event) => {
    setDisabled(event.empty || !event.complete || event.error);
    if (event.error) {
      setError(event.error.message);
    } else if (error && error.includes("card")) {
      setError("");
    }
  };

  if (!basket) {
    return (
      <div className="payment">
        <div className="payment_container">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  // Redirect if basket is empty
  if (basket.length === 0) {
    return (
      <div className="payment">
        <div className="payment_container">
          <h1>Your basket is empty</h1>
          <p>Add some items to your basket before proceeding to checkout.</p>
          <Link to="/">
            <button className="continue_shopping_btn">Continue Shopping</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment">
      <div className="payment_container">
        <h1>
          Checkout (<Link to="/checkout">{basket?.length || 0} items</Link>)
        </h1>

        <div className="payment_section">
          <div className="payment_title">
            <h3>Delivery Address</h3>
          </div>
          <div className="payment_address">
            <p>{user?.email || "guest@example.com"}</p>
            <p>123 React Lane</p>
            <p>Pretoria, SA</p>
          </div>
        </div>

        <div className="payment_section">
          <div className="payment_title">
            <h3>Review Items and Delivery</h3>
          </div>
          <div className="payment_items">
            {basket?.length > 0 ? (
              basket.map((item, index) => (
                <CheckoutProducts key={item.id || index} {...item} />
              ))
            ) : (
              <p>No items in basket</p>
            )}
          </div>
        </div>

        <div className="payment_section">
          <div className="payment_title">
            <h3>Payment Method</h3>
          </div>
          <div className="payment_details">
            <div
              style={{
                background: "#f8f9fa",
                padding: "10px",
                borderRadius: "4px",
                marginBottom: "15px",
                fontSize: "14px",
              }}
            >
              <strong>Test Card Numbers:</strong>
              <br />
              Success: 4242 4242 4242 4242
              <br />
              Any future date for expiry, any 3 digits for CVC
            </div>

            <form onSubmit={handleSubmit}>
              <CardElement
                onChange={handleChange}
                options={{
                  style: {
                    base: {
                      fontSize: "16px",
                      color: "#424770",
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                    invalid: {
                      color: "#9e2146",
                    },
                  },
                  hidePostalCode: false,
                }}
              />

              <div className="payment_price_container">
                <NumericFormat
                  renderText={(value) => <h3>Order Total: {value}</h3>}
                  decimalScale={2}
                  value={getBasketTotal(basket) || 0}
                  displayType={"text"}
                  thousandSeparator={true}
                  prefix={"$"}
                />

                <button
                  disabled={processing || disabled || succeeded}
                  type="submit"
                  className={`payment_button ${
                    processing || disabled || succeeded ? "disabled" : ""
                  }`}
                >
                  {processing
                    ? "Processing..."
                    : succeeded
                    ? "Payment Successful!"
                    : "Buy Now"}
                </button>
              </div>

              {error && (
                <div
                  className="payment_error"
                  style={{
                    color: "#721c24",
                    background: "#f8d7da",
                    padding: "10px",
                    borderRadius: "4px",
                    marginTop: "10px",
                  }}
                >
                  {error}
                </div>
              )}

              {succeeded && (
                <div
                  className="payment_success"
                  style={{
                    color: "#155724",
                    background: "#d4edda",
                    padding: "10px",
                    borderRadius: "4px",
                    marginTop: "10px",
                  }}
                >
                  Payment successful! Saving your order and redirecting...
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
