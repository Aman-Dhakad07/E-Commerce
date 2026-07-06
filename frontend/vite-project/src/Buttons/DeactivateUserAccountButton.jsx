import axios from "axios";

const DeactivateAccountButton = ({ userId }) => {
      console.log("UserID received:", userId);


  const deactivateAccount = async () => {
     const confirmDeactivate = window.confirm(
    "Are you sure you want to deactivate your account?"
  );

  if (!confirmDeactivate) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:3000/users/${userId}/deactivate`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      // Optional: Log the user out after deactivation
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/login";

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Failed to deactivate account.");
    }
  };

  return (
    <button
      onClick={deactivateAccount}
      className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition duration-200 hover:cursor-pointer"
    >
      Deactivate Account
    </button>
  );
};

export default DeactivateAccountButton;