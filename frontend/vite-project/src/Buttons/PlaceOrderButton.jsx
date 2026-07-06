import axios from "axios";
import { useNavigate } from "react-router-dom";

function PlaceOrderButton({
  selectedAddress,
  paymentMethod,
}) {

  const navigate = useNavigate();

  const placeOrder = async () => {

    if (!selectedAddress) {
      alert("Please select a delivery address.");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:3000/order/",
        {
          shippingAddressId: selectedAddress,
          paymentMethod: paymentMethod,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
       console.log("Selected Address in placeorderButton:", selectedAddress);

      console.log(response.data);

      alert("Order placed successfully!");

      navigate("/orders");

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Failed to place order.");
    }
  };

  return (
    <button
      onClick={placeOrder}
      className="w-full bg-green-600 text-white py-3 rounded-lg mt-6 hover:bg-green-700 font-bold text-lg"
    >
      Place Order
    </button>
  );
}

export default PlaceOrderButton;