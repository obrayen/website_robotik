import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const UpgradeToAdmin = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const ADMIN_CODE = "RAHASIA123"; // ganti dengan kode admin kamu

  const handleUpgrade = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      toast.error("Kamu harus login dulu!");
      navigate("/login");
      return;
    }

    if (code === ADMIN_CODE) {
      currentUser.role = "admin";

      // Update current user di localStorage
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      // Update data user di daftar user
      const allUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = allUsers.map(user =>
        user.username === currentUser.username
          ? { ...user, role: "admin" }
          : user
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      toast.success("Berhasil upgrade ke admin!");
      navigate("/profile");
    } else {
      toast.error("Kode verifikasi salah!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Upgrade ke Admin</h1>
      <input
        type="text"
        placeholder="Masukkan kode admin"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="p-2 rounded text-black"
      />
      <button
        onClick={handleUpgrade}
        className="mt-4 bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
      >
        Upgrade
      </button>
    </div>
  );
};

export default UpgradeToAdmin;
