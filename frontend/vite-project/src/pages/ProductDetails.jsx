import axios  from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddToCartButton from "../Buttons/AddToCartButton";

function ProductDetails() {
  const [product,setProduct] = useState({});

  const {id}= useParams();


  useEffect(() => {
  // const callapi = ()=>{
  const fetchproduct =async()=>{
    try{
      const token =localStorage.getItem("token");

       let response = await axios.get(`http://localhost:3000/product/${id}`,{
        headers:{
           Authorization: `Bearer ${token}`,
        }
       });
       console.log(response.data);

       setProduct(response.data)



    }catch(err){
  console.log(err.response?.data || err.message);
    }
  }
  fetchproduct();

},[id])
// }

  // useEffect(()=>{
  //   callapi();
  // },[id]);
  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        Product Details
      </h1>

      <div className="bg-white p-4 rounded shadow">
         <h2 className="text-xl font-semibold">
          ProductId :: {id}
          </h2>
        <h2 className="text-xl font-semibold">
          {product.title}
          </h2>

        <p><span className="font-semibold">Description</span>: {product.description}</p>

        <p><span className="font-semibold">Price:</span> ₹{product.price}</p>

        <p><span className="font-semibold">Discount Price:</span> ₹{product.discountPrice}</p>

        <p><span className="font-semibold">Brand: </span> {product.brand}</p>

        {/* <button className="bg-blue-500 text-white px-4 py-2 rounded mt-3">
          Add To Cart
        </button> */}

        <AddToCartButton product={product} className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:cursor-pointer"/>
      </div>
    </div>
  );
}

export default ProductDetails;