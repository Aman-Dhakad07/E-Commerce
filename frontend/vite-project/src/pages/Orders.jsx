import { useState,useEffect } from "react";
import axios from "axios";


function Orders() {
  const [orders,setOrders] =useState([]);

const callapi= () => {
const fetchOrders = async()=> {
  const token = localStorage.getItem("token");
  try{
    let response = await axios.get("http://localhost:3000/order/my",{
      headers:{
        Authorization: `Bearer ${token}`
      }
    });

    console.log(response.data.orders);
    setOrders(response.data.orders);

  }catch(err){
    console.log(err?.response.data)
  }
 
}
   fetchOrders();
}


  useEffect(()=>{
    callapi();
  },[])




  const cancelOrder = async(orderId)=> {
    try{
      let token = localStorage.getItem("token");
      console.log("Order id is : ",orderId)

    let response=  await axios.patch(`http://localhost:3000/order/${orderId}/cancel`,
        {},
        {
        headers:{
          Authorization:`Bearer ${token}`
        }
            })
            alert("Order Cancelled ");
            // console.log(`Order Cancelled Successfully of ID:  ,{orderId}`);

            //update the cancelled order in state
            // setOrders((prevOrders)=> {
            //   prevOrders.map((order)=>{
            //     order._id === orderId 
            //     ? {...order,orderStatus:"Cancelled"}
            //     : order
            //   })
            // })

        setOrders((prevOrders) =>
  prevOrders.map((order) =>
    order._id === orderId ? response.data.order : order
  )
);


    }catch(err){
      console.log(err.response?.data || err.data);
    }
  }


  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white p-4 rounded shadow mb-4"
        >
          <p>
            <strong>Order ID:</strong> {order._id}
          </p>

          {/* <p>
            <strong>Product:</strong> {order.items}
          </p> */}

          <p>
            <strong> Amount:</strong> ₹{order.totalAmount}
          </p>

           <p>
            <strong>Payment method:</strong> {order.paymentMethod}
          </p>

          <p>
  <strong>Order Status:</strong>{" "}
  <span
    className={
      order.orderStatus === "Cancelled"
        ? "text-red-600 font-bold"
        : "text-green-600 font-bold"
    }
  >
    {order.orderStatus}
  </span>
</p>

<p>
  <strong>Payment Status:</strong> {order.paymentStatus}
</p>



          <p>
            <strong>Ordered on :</strong>
             {/* {order.createdAt} */}
             {new Date(order.createdAt).toLocaleDateString("en-IN")}
          </p>
          <p>
            <strong>Updated on :</strong> 
            {/* {order.updatedAt} */}
            {new Date(order.updatedAt).toLocaleDateString("en-IN")}
          </p>


           {/* <div className="flex justify-end mr-20">
            <button className="font-bold text-mauve-900 bg-amber-700 border-b-gray-600 rounded-xl  p-1 hover:cursor-pointer hover:scale-110  transition duration-75 ease-in-out "
            onClick={()=> calcelOrder(order._id)}>
              Cancel Order
              </button>
           </div> */}


           {order.orderStatus !== "Cancelled" ? (
  <div className="flex justify-end mr-20">
    <button
      className="bg-amber-700 text-white font-bold rounded-xl px-3 py-2 hover:cursor-pointer hover:scale-105 transition"
      onClick={() => cancelOrder(order._id)}
    >
      Cancel Order 
    </button>
  </div>
) : (
  <div className="flex justify-end mr-20">
    {/* <span className="text-red-600 font-bold text-lg">ORDER CANCELLED </span> */}
    
    <span
  className={
    order.orderStatus === "Cancelled"
      ? "text-red-600 font-bold"
      : order.orderStatus === "Delivered"
      ? "text-green-600 font-bold"
      : order.orderStatus === "Pending"
      ? "text-yellow-600 font-bold"
      : "text-blue-600 font-bold"
  }
>
  {order.orderStatus}
</span>

  </div>
)}

           <h3 className="font-bold mt-4">
            Ordered Items
          </h3>
         

          {order.items.map((item)=>(
           <div key={item._id}
           className="border p-2 mt-2 rounded">
            <p>
              Product: {item.product.title}
            </p>
            <p>
               Quantity: {item.quantity}
            </p>
            <p>
              Total Amount : ₹{item.price}
            </p>


           </div>
            ))}

        </div>
      ))}
    </div>
  );
}

export default Orders;