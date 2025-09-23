//final
import React from "react";
import { useAuth } from "../context/Authprovider";
import toast from "react-hot-toast";

const Logout = () => {
  const [authUser, setAuthUser] = useAuth();

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem("users");
    toast.success("Logout successfully ✅");
  };

  return (
    <button
      className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 duration-300"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default Logout;
