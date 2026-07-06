import {useNavigate} from "react-router-dom";


export const LogoutButton = () => {
  const navigate = useNavigate();


  const handleLogout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    navigate("/login");

    window.location.reload();
  }
  return (
   <button
      onClick={handleLogout}
      className="bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition cursor-pointer"
    >
      Logout
    </button>
  )
}
