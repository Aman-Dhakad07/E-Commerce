

import { useState } from "react"
import EditProfileButton from "../Buttons/EditProfileButton";
// import { CreateAddressButton } from "../Buttons/CreateAddressButton";

const EditProfilePage = () => {

    // const logggedinuser = JSON.parse(localStorage.getItem("user"));

    const [user,setuser] = useState({
        name:"",
        phone:"",
        email:"",
    })

    // console.log("user in Editprofile",user)
  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
    <h1 className="text-3xl font-bold mb-6 text-center">User Details</h1>

    <input
    type="text"
    placeholder="FullName"
    className="w-full border p-3 rounded mb-4"
    value={user.name}
    onChange={(e)=>{
        console.log(e.target.value);
        setuser({
            ...user,
            name:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="Phone NO."
    className="w-full border p-3 rounded mb-4"
    value={user.phone}
    onChange={(e)=> {
        console.log(e.target.value);
        setuser({
            ...user,
            phone:e.target.value
        })
    }}
    />


    <input
    type="text"
    placeholder="Email"
    className="w-full border p-3 rounded mb-4"
    value={user.email}
     onChange={(e)=> {
        console.log(e.target.value);
        setuser({
            ...user,
            email:e.target.value
        })
    }}
    />


 
     <EditProfileButton user={user}/>


    </div>
  )
}


export default EditProfilePage;