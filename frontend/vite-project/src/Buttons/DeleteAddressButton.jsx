import axios from "axios";

function DeleteAddressButton({ id, refresh }) {

  const deleteAddress = async () => {

    if (!window.confirm("Delete this address?")) return;

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3000/address/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Address Deleted");

      refresh();

    } catch (err) {

      console.log(err.response?.data || err.message);

    }

  };

  return (
    <button
      onClick={deleteAddress}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Delete
    </button>
  );
}

export default DeleteAddressButton;