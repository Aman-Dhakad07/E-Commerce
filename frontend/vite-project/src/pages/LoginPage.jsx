import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";


function LoginPage() {
  const [user, setUser] = useState({
    email:"",
    password:""
  })
  const navigate = useNavigate();

 const loggedinUsser = async()=>{
  try{
       let userData = await axios.post("http://localhost:3000/users/login",user)

       console.log(userData)

       //Save token if received
       if(userData.data.token){
       localStorage.setItem("token",userData.data.token)
       }

       //Save user if received
       if(userData.data.user){
       localStorage.setItem("user",JSON.stringify(userData.data.user))
       }


      // alert("Login Successful");
      
      navigate("/profile");
      window.location.reload();


  }
  catch(err)
  {
    console.log(err)
  }


 }


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          value={user.email}
          onChange={(e)=>{
                    console.log(e.target.value)
                    setUser({
                      ...user,
                      email:e.target.value
                    })
                    console.log(user)

          }}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          value={user.password}
              onChange={(e)=>{
                    setUser({
                      ...user,
                      password:e.target.value
                    })
                    console.log(user)

          }}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded" onClick={loggedinUsser}>
          Login
        </button>

        <p className="text-center mt-4">
          Don't have an account?

        </p>
      </div>
    </div>
  );
}

export default LoginPage;