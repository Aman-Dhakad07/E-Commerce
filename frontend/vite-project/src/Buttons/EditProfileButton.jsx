import axios from "axios";

const EditProfileButton = ({user}) => {
    console.log("User received:", user);


    const editProfile=async()=> {
       try{
                console.log("Sending:", user);

         const token = localStorage.getItem("token");
         console.log(token);

        const response = await axios.put("http://localhost:3000/users/profile",
            user,
            {
            headers:{
          Authorization:`Bearer ${token}`
        }
        });
        console.log(response.data);
        alert("User Profile Updated successfully")
       }catch(err){
        console.log(err.response?.data || err.message);
       }

    }
  return (
    <div>
        <button className="bg-indigo-500 text-white py-2 px-2 rounded hover:bg-indigo-600 hover:cursor-pointer"
        onClick={editProfile}>
            Save Changes
        </button>
    </div>
  )
}

export default EditProfileButton