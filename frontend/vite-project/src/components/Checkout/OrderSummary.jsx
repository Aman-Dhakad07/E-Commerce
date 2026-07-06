function OrderSummary({ cartItems }) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6">

      <h2 className="text-2xl font-bold mb-5">
        Order Summary
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">
          Your cart is empty.
        </p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item._id}
            className="flex justify-between items-center border-b py-4"
          >
            <div className="flex gap-4">

              <img
                src={item.product.image}
                alt={item.product.title}
                className="w-20 h-20 object-cover rounded"
              />

              <div>

                <h3 className="font-semibold text-lg">
                  {item.product.title}
                </h3>

                <p className="text-gray-600">
                  Quantity : {item.quantity}
                </p>

                <p className="text-green-600 font-bold">
                  ₹{item.product.price}
                </p>

              </div>

            </div>

            <div className="text-xl font-bold">
              ₹{item.product.price * item.quantity}
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default OrderSummary;