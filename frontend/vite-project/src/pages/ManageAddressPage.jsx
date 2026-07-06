
import { useEffect, useState } from "react";
import axios from "axios";
import AddressCard from "../components/Address/AddressCard";
import AddAddressButton from "../components/AddAddressButton";

function ManageAddressPage() {
  const [addresses, setAddresses] = useState([]);

  const fetchAddresses = async () => {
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

      setAddresses(response.data.addresses);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">
          Manage Addresses
        </h1>

        <AddAddressButton />
      </div>

      {addresses.map((address) => (
        <AddressCard
          key={address._id}
          address={address}
          refresh={fetchAddresses}
        />
      ))}
    </div>
  );
}

export default ManageAddressPage;