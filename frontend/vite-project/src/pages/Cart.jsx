import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems]=useState([]);
  const [totalPrice, setTotalPrice] =useState(0);
  const[shippingAddressId, setShippingAddressId] = useState("");

  const navigate = useNavigate();

  const callapi = () => {
  // useEffect(()=>{
    const fetchCartItems = async()=> {
      try{
        const token =localStorage.getItem("token");

        let response = await axios.get("http://localhost:3000/cart/",
          {
            headers:{
           Authorization: `Bearer ${token}`,
        }
          }
        )

        console.log("Cart Data:",response.data.items);
        // console.log(Array.isArray(response.data.items));

        // console.log(response.data);
        setCartItems(response.data.items);
        setTotalPrice(response.data.totalPrice)


      }catch(err){
        console.log(err.response?.data || err.message);

      }
    }
    fetchCartItems();
  // },[])
  }
    useEffect(()=>{
    callapi();
  },[]);


   const removeItem = async(productId) => {
   try{
    const token = localStorage.getItem("token");
    await axios.delete(`http://localhost:3000/cart/remove/${productId}`,{
      headers:{
      Authorization: `Bearer ${token}`,
      },
       data: {
      productId: productId,
    },
      });

      //Refresh cart
    callapi();

   }catch(err){
    console.log(err.response?.data || err.message);
   }
  };



  useEffect(()=> {
  const getAddressById = async()=>{
   try{
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));


    const response = await axios.get(`http://localhost:3000/address/${user.id}`,{
      headers:{
        Authorization:`Bearer ${token}`
      },

    })
    // console.log(response.data);
     console.log("Shippping address id",response.data.address?._id)

   const addressId = response.data.address._id;
   setShippingAddressId(addressId);


   }catch(err){
          console.log(err.response?.data  || err.message);
   }
  }
  getAddressById();
  },[]);


  // const placeOrder  =async()=>{
  //   try{

  //     if (!shippingAddressId) {
  //       alert("Shipping address not found.");
  //       return;
  //     }

  //     const token  = localStorage.getItem("token");

  //           console.log("Shipping Address ID:", shippingAddressId);


  //     let response = await axios.post("http://localhost:3000/order/",
  //       {
  //         shippingAddressId,
  //         paymentMethod:'COD'
  //     },
  //       {
  //       headers:{
  //         Authorization: `Bearer ${token}`
  //       }
  //     });

  //     alert("Order placed successfully!");

  //     console.log("Your order is placed : ",response.data);

  //     //Refresh cart after order
  //     callapi();

  //   }catch(err){
  //     console.log(err.response?.data || err.message);
  //   }
  // }


  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cartItems.map((item) => (

        <div
          key={item?._id}
          className="bg-white p-4 rounded shadow mb-4"
        >

          {/* <h2 className="text-xl font-semibold">
            {item?._id}
          </h2> */}


          <h2 className="text-xl font-semibold">
            {item?.product?.title}
          </h2>

          <p>Price: ₹{item.product.price}</p>

          <p>Quantity: {item?.quantity}</p>
           <button
            onClick={() => removeItem(item.product._id)}
            className="bg-red-500 text-white px-4 py-2 mt-2 rounded"
          >
            Remove
          </button>

         </div>

      ))}

      <div className="mt-4 text-2xl font-bold text-green-600">
      Total Price: ₹{totalPrice}
    </div>
    <div className="flex justify-end mt-6">

  {cartItems.length > 0 && (
  <button
    onClick={() => navigate("/checkout")}
    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
  >
    Proceed to Checkout
  </button>
)}
</div>



    {/* <div className="flex justify-center">
      <button className="font-semibold text-3xl text-mauve-900 border-2 border-gray-500  bg-blue-400  px-4 py-2 rounded hover:cursor-pointer"
      onClick={placeOrder}>
      Place Order
       </button>
    </div> */}

    </div>
  );
}

export default Cart;