import { useState } from "react"
import { CreateAddressButton } from "../Buttons/CreateAddressButton";

export const AddressPage = () => {

    const user = JSON.parse(localStorage.getItem("user"));

    const [userAddress,setUserAddress] = useState({
        fullName: user?.name || "",
        phone:"",
        addressLine1:"",
        addressLine2:"",
        city:"",
        state:"",
        country:"India",
        pincode:"" ,
    })

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
    <h1 className="text-3xl font-bold mb-6 text-center">Address Details</h1>

    <input
    type="text"
    placeholder="FullName"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.fullName}
    readOnly
    onChange={(e)=>{
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            fullName:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="Phone NO."
    className="w-full border p-3 rounded mb-4"
    value={userAddress.phone}
    onChange={(e)=> {
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            phone:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="addressLine1"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.addressLine1}
    onChange={(e)=> {
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            addressLine1:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="addressLine2"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.addressLine2}
     onChange={(e)=> {
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            addressLine2:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="city"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.city}
    onChange={(e)=> {
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            city:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="state"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.state}
    onChange={(e)=> {
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            state:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="country"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.country}
    readOnly
    onChange={(e)=>{
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            country:e.target.value
        })
    }}
    />

    <input 
    type="text"
    placeholder="pincode"
    className="w-full border p-3 rounded mb-4"
    value={userAddress.pincode}
    onChange={(e)=>{
        console.log(e.target.value);
        setUserAddress({
            ...userAddress,
            pincode:e.target.value
        })
    }}
    />
    <CreateAddressButton  userAddress={userAddress}
    className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:cursor-pointer"/>
    </div>
  )
}



        // const { fullName, phone, addressLine1, addressLine2, city, state, country, pincode } = req.body;
