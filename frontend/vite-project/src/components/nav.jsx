import {Link} from 'react-router-dom'
import axios from 'axios';
import { useEffect, useState } from 'react';

const Nav = ({cartCount, setCartCount}) => {

  // const [cartCount, setCartCount] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
  const cartnumber = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:3000/cart/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCartCount(response.data.items.length);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  if (token) {
    cartnumber();
  }
}, []); // 


  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold" onClick={()=>{window.location.href="/"}}>
          E-Commerce
        </h1>

        <ul className="flex gap-6">

        {!token ? (
          <>
          <Link to="/" >Home</Link>
        <Link to="/login" >Login </Link>
        <Link to="/signup" >Signup</Link>
        </>
        ) : (
          <>
          <Link to="/" >Home</Link>
          <Link to="/orders" >MyOrders</Link>
          <Link to="/cart" >CART🛒 
          {/* <span className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white "> */}
            {cartCount}
            {/* </span> */}
             </Link>
          <Link to="/profile" className='text-2xl'>🙎🏻‍♂️</Link>
          </>
        )}


        </ul>
      </div>
    </nav>
  )
}

export default Nav