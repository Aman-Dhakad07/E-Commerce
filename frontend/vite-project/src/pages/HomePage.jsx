import { useNavigate } from "react-router-dom";
import { useEffect } from "react";


const HomePage = () => {

  const navigate = useNavigate();

  const Products = ()=> {
    try{
      const token = localStorage.getItem("token");

      if(token){
        navigate("/products");
      }else{
        navigate("/login")
      }

    }catch(err){
      console.log(err.message || err?.response.data)
    }
  }

  useEffect(()=> {
Products();
  },[])


  return (
     <div className="min-h-screen bg-gray-100">

      <div className="text-center pt-20">
        <h1 className="text-4xl font-bold mb-4">
            Home page
            </h1>

        <p className="text-lg text-gray-600 mb-6">
             Happy Shopping...
        </p>

        <button className="bg-blue-500 text-white px-6 py-2 rounded">
          Get Started
        </button>
      </div>

    </div>
    )
}

export default HomePage