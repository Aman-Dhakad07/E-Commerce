import { Link } from "react-router-dom";
import AddressCard from "./AddressCard";

function AddressSelector({
  addresses,
  selectedAddress,
  setSelectedAddress,
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold">
          Select Delivery Address
        </h2>

        <Link
          to="/address"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Manage Addresses
        </Link>

      </div>

      {addresses.length === 0 ? (
        <div className="text-center">

          <p className="text-gray-500 mb-4">
            No address found.
          </p>

          <Link
            to="/address"
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Add Address
          </Link>

        </div>
      ) : (
        addresses.map((address) => (
          <AddressCard
              key={address._id}
            address={address}
            selectedAddress={selectedAddress}
            setSelectedAddress={setSelectedAddress}
          />
        ))
      )}
    </div>
  );
}

export default AddressSelector;