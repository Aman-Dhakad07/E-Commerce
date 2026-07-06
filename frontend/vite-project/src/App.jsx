import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Nav from "./components/nav.jsx";


import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import Cart from "./pages/Cart.jsx";
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Orders from "./pages/Orders.jsx";
import Profile from "./pages/Profile.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import { AddressPage } from "./pages/AddressPage.jsx";
import EditProfilePage from "./pages/EditProfilePage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";

function App() {
  const [cartCount, setCartCount] = useState(0);

  //  const token = localStorage.getItem("token");


  let [userValid, setUserValid] = useState(false);
  function callApi() {
    async function isUSerValid() {
      try {
        let verified = await axios.get("http://localhost:3000/users/Profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (verified) {
          setUserValid(true);
        } else {
          setUserValid(false);
        }
      } catch (err) {
        console.log(err);
        setUserValid(false);
      }
    }
    isUSerValid();
  }

  useEffect(() => {
    callApi();
  }, []);

  return (
    <BrowserRouter>
      <Nav 
      cartCount={cartCount}
      setCartCount={setCartCount}/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={userValid?<Navigate to="/profile" />:<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/cart" element={<Cart
        cartCount={cartCount}
        setCartCount={setCartCount}
        />} />
        <Route path="/products" element={<Products   setCartCount={setCartCount} />} />
        <Route path="/productDetails/:id" element={<ProductDetails />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={!userValid?<Navigate to="/login" />:<Profile />} />
        <Route path="/address" element={<AddressPage/>} />
        <Route path="/editprofile" element={<EditProfilePage/>}/>
        <Route path="/checkout" element={<CheckoutPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
