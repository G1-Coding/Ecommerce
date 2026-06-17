import React from "react";
import { GiCrossedSabres } from "react-icons/gi";

export default function RegisterModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="bg-white w-[90%] max-w-md mt-10 rounded-xl shadow-lg p-6 z-50 transform transition-transform duration-1000 translate-y-0">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <form className="flex flex-col gap-3">
          <input type="text" placeholder="Username" className="border border-yellow-500 p-2 rounded-lg outline-0" />
          <input type="email" placeholder="Email" className="border border-yellow-500 p-2 rounded-lg outline-0" />
          <input type="password" placeholder="Password" className="border border-yellow-500 p-2 rounded-lg outline-0" />
          <input type="password" placeholder="Confirm Password" className="border border-yellow-500 p-2 rounded-lg outline-0" />
          <div className="flex gap-1">
            <input type="checkbox"/> <span className="text-sm mt-[0.1px] text-gray-500">Remember me</span>
          </div>
          <button className="bg-yellow-500 transition-all duration-300 hover:bg-[#007f73] text-white py-2 rounded-4xl mt-4">
            Register
          </button>
        </form>

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl"
        >
          <GiCrossedSabres size={25} className="text-red-500" />
        </button>
      </div>
    </div>
  );
}