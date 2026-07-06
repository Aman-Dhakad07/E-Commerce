import axios from "axios";
import { useEffect, useState } from "react";




function ProfileStats() {

    const [orders,setOrders] = useState([]);


// const user = JSON.parse(localStorage.getItem("user"));
// console.log("USER ID in profile stats:",user.id);


    const getmyOrder =async()=> {
        try{
            let token = localStorage.getItem("token");
            const response=  await axios.get(`http://localhost:3000/order/my`,{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })

            console.log(response.data);
            setOrders(response.data.orders);

        }catch(err){
            console.log(err.response?.data || err.message);
        }
        // getmyOrder();
    }
console.log("ProfileStats Rendered");
    useEffect(()=>{
       console.log("ProfileStats useEffect");
        getmyOrder();
    },[]);


  return (

    <div className="grid grid-cols-3 gap-5 mt-8">

      <div className="bg-white rounded-xl shadow p-5 text-center">

        <h2 className="text-3xl font-bold text-blue-500">
          {orders.length}
        </h2>

        <p>Total Orders</p>

      </div>

      <div className="bg-white rounded-xl shadow p-5 text-center">

        <h2 className="text-3xl font-bold text-green-500">
            {orders.filter(order => order.status === "Delivered").length}
        </h2>

        <p>Delivered</p>

      </div>

      <div className="bg-white rounded-xl shadow p-5 text-center">

        <h2 className="text-3xl font-bold text-red-500">
          {orders.filter(order => order.status === "Cancelled").length}
        </h2>

        <p>Cancelled</p>

      </div>

    </div>

  );
}

export default ProfileStats;


