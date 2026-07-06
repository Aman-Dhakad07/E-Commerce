import axios from "axios";


function AddToCartButton(props) {

  const addToCart = async(productId)=>{
      
    try{
      const token = localStorage.getItem("token");

    const response = await axios.post("http://localhost:3000/cart/add",
       {
        productId: productId,
        quantity: 1,
      },
      {
      headers:{
        Authorization:`Bearer ${token}`,
      }
    });
    console.log(response.data);
      alert("Product added to cart successfully!");

// setCartCount(response.data.items.length);
    }catch(err){
          console.log(err.response?.data || err.message);

    }
  }


  return (
    <div>
     <button  
       className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:cursor-pointer" 
       onClick={()=>addToCart(props.product._id)}  >
              Add To Cart
            </button>
    </div>
  )
}

export default AddToCartButton