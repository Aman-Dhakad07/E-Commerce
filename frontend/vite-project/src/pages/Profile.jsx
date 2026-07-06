import axios from "axios";
import { useEffect, useState } from "react";
import { ProfileSidebar } from "../components/Profile/ProfileSidebar";
import { ProfileHeader } from "../components/Profile/ProfileHeader";
import ProfileStats from "../components/Profile/ProfileStats";
import ProfileDetails from "../components/Profile/ProfileDetails";



function Profile() {
  const[user,setUser]= useState({});

const callApi =()=>{
  const fetchProfile = async()=>{
   try{
     const token = localStorage.getItem("token");

     let userData =await axios.get("http://localhost:3000/users/Profile",
      {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
     );

     console.log("API Response:", userData.data);
    // console.log(userData.data);
    setUser(userData.data.user || userData.data);


   }catch(err){
     console.log("Error:", err.response?.data || err.message);
   }
  }
fetchProfile();

}
  useEffect(()=>{
      console.log("Profile Loaded");
    callApi();
  },[])

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex gap-8">

        <ProfileSidebar user={user}/>

        <div className="flex-1">

          <ProfileHeader user={user} />

          <ProfileStats user={user}/>

          <ProfileDetails user={user} />

        </div>

      </div>

    </div>

  );
}

export default Profile;