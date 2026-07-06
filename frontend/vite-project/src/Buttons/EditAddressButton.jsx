import { useNavigate } from "react-router-dom";

function EditAddressButton({ address }) {

  const navigate = useNavigate();

  return (
    <button
      onClick={() =>
        navigate("/edit-address", {
          state: address,
        })
      }
      className="bg-blue-500 text-white px-4 py-2 rounded"
    >
      Edit
    </button>
  );
}

export default EditAddressButton;