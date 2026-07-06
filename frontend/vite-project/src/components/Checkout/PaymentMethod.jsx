function PaymentMethod({
  paymentMethod,
  setPaymentMethod,
}) {

  const paymentMethods = [
    { label: "Cash On Delivery", value: "COD" },
    { label: "UPI", value: "UPI" },
    { label: "Credit / Debit Card", value: "CARD" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">
        Payment Method
      </h2>

      {paymentMethods.map((method) => (
        <label
          key={method.value}
          className="flex items-center gap-3 mb-3"
        >
          <input
            type="radio"
            name="paymentMethod"
            value={method.value}
            checked={paymentMethod === method.value}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />

          {method.label}
        </label>
      ))}
    </div>
  );
}

export default PaymentMethod;