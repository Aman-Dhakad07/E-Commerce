import { useEffect, useState } from "react";
import axios from "axios";

import AddressSelector from "../components/Checkout/AddressSelector";
import OrderSummary from "../components/Checkout/OrderSummary";
import PaymentMethod from "../components/Checkout/PaymentMethod";
import PriceDetails from "../components/Checkout/PriceDetails";
import PlaceOrderButton from "../Buttons/PlaceOrderButton";

function CheckoutPage() {

    const [cartItems, setCartItems] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");

    const token = localStorage.getItem("token");

    const fetchData = async () => {

        try {

            const cartRes = await axios.get(
                "http://localhost:3000/cart",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setCartItems(cartRes.data.items);

            const addressRes = await axios.get(
    "http://localhost:3000/address/",
    {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    }
);

console.log(addressRes.data);

setAddresses(addressRes.data.addresses);
console.log("Addresses in checkout page: :", addressRes.data.addresses);
        if (addressRes.data.addresses.length > 0) {
            setSelectedAddress(addressRes.data.addresses[0]._id);
            console.log("Default Address ID:", addressRes.data.addresses[0]._id);
        } else {
            setAddresses([]);
        }
} catch (err) {
    console.log(err.response?.data || err.message);
        }

    };

    useEffect(() => {
        fetchData();
    }, []);


    useEffect(() => {
    console.log("Selected Address changed:", selectedAddress);
}, [selectedAddress]);



    const subtotal = cartItems.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                Checkout
            </h1>

            <div className="grid grid-cols-3 gap-8">

                <div className="col-span-2">

                    <AddressSelector
                        addresses={addresses}
                        selectedAddress={selectedAddress}
                        setSelectedAddress={setSelectedAddress}
                    />

                    <PaymentMethod
                        paymentMethod={paymentMethod}
                        setPaymentMethod={setPaymentMethod}
                    />

                    <OrderSummary
                        cartItems={cartItems}
                    />

                </div>

                <div>

                    <PriceDetails
                        subtotal={subtotal}
                    />

                    <PlaceOrderButton
                        selectedAddress={selectedAddress}
                        paymentMethod={paymentMethod}
                    />

                </div>

            </div>

        </div>

    );

}

export default CheckoutPage;