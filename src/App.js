import "./App.css";
import "./components/Header.css";
import { Route, Switch, Redirect } from "react-router-dom";
import { useEffect, useContext } from "react";
import Home from "./components/Home";
import Products from "./components/Products";
import Header from "./components/Header";
import ProductsDetails from "./components/ProductsDetails";
import Login from "./components/Login";
import Orders from "./components/Orders";
import Prime from "./components/Prime";
import NotFound from "./components/NotFound";
import { auth } from "./firebase";
import ShoppingContext from "./components/Shopping/shoppingContext";
import Checkout from "./components/Checkout";
import Payment from "./components/Payment";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const promise = loadStripe(
  "pk_test_51RO202GgBuZH9yc1vkI5zyJu2E3RJCGiqnbDE7NMDv9c8LiweAu8xZPdXFGbDTtufJGqwVL5UyYTZ8ueeYc0MI3E00UIY6Plyt"
);

const App = () => {
  const shoppingContext = useContext(ShoppingContext);
  const { setUser } = shoppingContext || { basket: [] };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      console.log("User is -> ", authUser);
      if (authUser) {
        setUser(authUser);
      } else {
        setUser(null);
      }
    });

    // Cleanup function to unsubscribe from the listener
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Header />
      <main>
        <Switch>
          <Route path="/" exact>
            <Redirect to="/home" />
          </Route>
          <Route path="/home">
            <Home />
          </Route>
          <Route path="/products/:id">
            <ProductsDetails />
          </Route>
          <Route path="/products">
            <Products />
          </Route>
          <Route path="/checkout">
            <Checkout />
          </Route>
          <Route path="/payment">
            <Elements stripe={promise}>
              <Payment />
            </Elements>
          </Route>
          <Route path="/login">
            <Login />
          </Route>
          <Route path="/orders">
            <Orders />
          </Route>
          <Route path="/prime">
            <Prime />
          </Route>
          <Route path="*">
            <NotFound />
          </Route>
        </Switch>
      </main>
    </>
  );
};

export default App;
