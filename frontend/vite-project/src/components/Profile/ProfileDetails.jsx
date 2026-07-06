import axios from "axios";
import { useEffect, useState } from "react";

function ProfileDetails({ user }) {
  const [address, setAddress] = useState({});

 useEffect(() => {
  const fetchAddress = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:3000/address/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Address Data:", response.data.address);
      setAddress(response.data.address);

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  fetchAddress(); //  Call it once here
}, []);

  return (
    <div className="mt-8 bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-5">
        Personal Information
      </h2>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <p className="font-semibold">Full Name</p>
          <p>{user.name}</p>
        </div>

        <div>
          <p className="font-semibold">Email</p>
          <p>{user.email}</p>
        </div>

        <div>
          <p className="font-semibold">Phone</p>
          <p>{user.phone}</p>
        </div>

        <div>
          <p className="font-semibold">Role</p>
          <p>{user.role}</p>
        </div>

        <div className="col-span-2">
          <p className="font-semibold">Address</p>

          <p>
            {address.addressLine1}, {address.addressLine2},{address.city},{" "}
            {address.state}, {address.country},  - {address.pincode}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileDetails;