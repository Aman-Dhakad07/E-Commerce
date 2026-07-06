import axios  from "axios";
import { useEffect, useState } from "react";
import AddToCartButton from "../Buttons/AddToCartButton";
import { useNavigate } from "react-router-dom";


function Products() {
  const [products,setProducts] = useState([]);

  const callapi = ()=>{
  const fetchproducts =async()=>{
    try{
      const token =localStorage.getItem("token");

       let response = await axios.get("http://localhost:3000/product/",{
        headers:{
           Authorization: `Bearer ${token}`,
        }
       });
       console.log(response.data);

       setProducts(response.data)



    }catch(err){
      console.log(err);
    }
  }
  fetchproducts();
}

  useEffect(()=>{
    callapi();
  },[]);

  const navigate = useNavigate();



  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-3 gap-4">

        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white p-4 rounded shadow hover:shadow-mauve-900 transition duration-75 ease-in-out ">

            <div  onClick={()=> navigate(`/productDetails/${product._id}`)}>
            <h2 className="text-xl font-semibold">
              {product.title}
            </h2>
            <p className="mt-2">
             <strong>Price :</strong> ₹{product.price}
            </p>
            <p className="mt-2">
             <strong>Discounted-Price :</strong>  ₹{product.discountPrice}
            </p>

            <h3 className="text-xl font-semibold">
              {product.brand}
            </h3>
            </div>

            <AddToCartButton product={product} 
                // setCartCount={setCartCount}

            className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:cursor-pointer" />


          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;