import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SignupPage() {
  const [user, setUser] = useState({
    email:"",
    password:""
  })
  const navigate = useNavigate();

  const signedUpUser =async()=>{
    try{
      let userData = await axios.post("http://localhost:3000/users/register",user);

      console.log(userData)
       localStorage.setItem("token",userData.data.token)
       localStorage.setItem("user",JSON.stringify(userData.data.user))
       navigate("/login")


    }catch(err){
      console.log(err);
    }

  }
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">Sign Up</h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 rounded mb-4"
          value={user?.name}
          onChange={(e)=>{
                    console.log(e.target.value)
                    setUser({
                      ...user,
                      name:e.target.value
                    })
                    console.log(user)

          }}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          value={user?.email}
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
          value={user?.password}
          onChange={(e)=>{
                    console.log(e.target.value)
                    setUser({
                      ...user,
                      password:e.target.value
                    })
                    console.log(user)

          }}
        />

        <button className="w-full bg-green-600 text-white p-3 rounded" onClick={signedUpUser}>
          Create Account
        </button>

        <p className="text-center mt-4">
          Already have an account?

        </p>
      </div>
    </div>
  );
}

export default SignupPage;