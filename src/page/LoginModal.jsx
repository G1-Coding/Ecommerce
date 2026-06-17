import React from "react";
import { GiCrossedSabres } from "react-icons/gi";
import { FaFacebook } from "react-icons/fa";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";


export default function LoginModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="bg-white w-[90%] max-w-md mt-10 rounded-xl shadow-lg p-6 z-50 transform transition-transform duration-1000 translate-y-0">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <form className="flex flex-col gap-3">
          <input type="email" placeholder="Email" className="border-yellow-500 border p-2 rounded-lg outline-0" />
          <input type="password" placeholder="Password" className="border border-yellow-500 p-2 rounded-lg outline-0" />
          <div className="flex justify-end text-sm text-gray-500">Forgot password?</div>

          <button className="bg-yellow-500 transition-all duration-300 hover:bg-[#007f73] text-white text-lg py-2 rounded-4xl mt-6">
            Login
          </button>
          <div className="text-center text-sm text-gray-500 mt-6">or Sign Up Using</div>
          <div>
            <div className="flex gap-1 justify-center">
                <FaFacebook size={30} className="text-[#1877F2] transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer" />
                <AiFillTwitterCircle size={33} className="text-[#1DA1F2] transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer" />
                <FcGoogle size={32} className="transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer" />
            </div>
          </div>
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