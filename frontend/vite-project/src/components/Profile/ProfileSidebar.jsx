import { Link } from "react-router-dom"
import DeactivateAccountButton from "../../Buttons/DeactivateUserAccountButton"
import { LogoutButton } from "../../Buttons/LogoutButton"


export const ProfileSidebar = ({user}) => {

  return (
    <div className="w-64 bg-white shadow-lg rounded-xl p-5">

      <h2 className="text-2xl font-bold mb-6">
        My Account
      </h2>

      <div className="flex flex-col gap-4">

        <Link
          to="/profile"
          className="bg-blue-500 text-white text-center py-2 rounded hover:bg-blue-600"
        >
          Profile
        </Link>

        <Link
          to="/orders"
          className="bg-green-500 text-white text-center py-2 rounded hover:bg-green-600"
        >
          My Orders
        </Link>

        <Link
          to="/address"
          className="bg-yellow-500 text-white text-center py-2 rounded hover:bg-yellow-600"
        >
           New Address
        </Link>

        <Link
        to="/editprofile"
         className="bg-indigo-500 text-white text-center py-2 rounded hover:bg-indigo-600">
          Edit Profile
        </Link>

        {/* <Link className="bg-red-500 text-white py-2 rounded hover:bg-red-600">
          Delete Account
        </Link> */}


        <DeactivateAccountButton userId={user._id}/>

        <LogoutButton/>

        {/* <button className="bg-gray-800 text-white py-2 rounded hover:bg-gray-900">
          Logout
        </button> */}

      </div>

    </div>
  )
}
