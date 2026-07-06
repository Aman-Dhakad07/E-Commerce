import axios from "axios";


export const CreateAddressButton = (props) => {
    const createAddress = async(userAddress)=> {
        try{
            const token = localStorage.getItem("token");

            let response = await axios.post("http://localhost:3000/address/",
                userAddress,
                {
                headers:{
                    Authorization:`Bearer ${token}`,
                }
            });
            console.log(response.data);
            alert("Address Saved successfully!");

        }catch(err){
            console.log(err.response?.data || err.message)
        }
    }
  return (
    <div>
       <button 
       className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:cursor-pointer"
       onClick={()=>createAddress(props.userAddress)}>
              Save Address
            </button>
    </div>
  )
}
