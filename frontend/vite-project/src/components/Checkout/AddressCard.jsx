function AddressCard({ address, selectedAddress, setSelectedAddress }) {
  return (
    <label
      className={`block border rounded-lg p-4 mb-4 cursor-pointer transition
      ${
        selectedAddress === address._id
          ? "border-blue-600 bg-blue-50"
          : "border-gray-300"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="radio"
          name="address"
          checked={selectedAddress === address._id}
          onChange={() => setSelectedAddress(address._id)}
          className="mt-1"
        />

        <div>
          <h3 className="font-bold text-lg">
            {address.fullName || address.name}
          </h3>

          <p>{address.phone}</p>

          <p>
            {address.addressLine1}
            {address.addressLine2 && `, ${address.addressLine2}`}
          </p>

          <p>
            {address.city}, {address.state}
          </p>

          <p>
            {address.country} - {address.pincode}
          </p>
        </div>
      </div>
    </label>
  );
}

export default AddressCard;