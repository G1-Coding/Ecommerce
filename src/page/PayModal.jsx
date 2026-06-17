import React, { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { discount } from "../components/method";
import qrcode from '../json/qrcode.png'
import { NavLink } from "react-router-dom";

export default function PayModal({ show, onClose, clearCart, total }) {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const handlePayment = () => {
        onClose()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setSuccess(true)
            clearCart()
        }, 2000)
    }
    // const total = payment
    
  if (!show && !loading && !success) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>

      {/* Modal */}
      <div className="bg-white w-64 rounded-xl shadow-lg p-6 z-50 transform transition-transform duration-1000 translate-y-0">
        <h2 className="text-2xl font-bold mb-3 text-center text-yellow-500">CheckOut</h2>

        <div className="">
            <img src={qrcode} alt="" className="w-20 m-auto" />
            <div className="text-center my-3 text-lg">
                ${total.toFixed(2)}
            </div>
            <div className="flex justify-center">
                <button className="px-2 py-1 w-32 bg-yellow-500 text-white rounded-lg border-0 outline-0
                            hover:bg-[#007f73] transition-all duration-200"
                        onClick={handlePayment}>
                    CheckOut
                </button>
            </div>
        </div>

        <button onClick={onClose} className="absolute top-2 right-3 text-xl">
          <RxCross2 size={20} className="text-gray-500 cursor-pointer"/>
        </button>
      </div>
      {loading && (
                <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white h-[257px] p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-4">
                    {/* Spinner */}
                    <div className="w-15 h-15 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>

                    {/* Text */}
                    <p className="text-lg font-semibold">Processing Payment...</p>
                </div>
                </div>
        )}
        {success && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[320px] text-center shadow-2xl animate-[scaleIn_0.3s_ease]">
        {/* ✅ Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100">
            <svg
              className="w-10 h-10 text-green-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* ✅ Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Payment Successful
        </h2>

        {/* ✅ Subtitle */}
        <p className="text-gray-500 mb-6">
          Your order has been placed successfully 🎉
        </p>

        {/* ✅ Button */}
        <NavLink to={"/man"}
          className="w-72 bg-green-500 hover:bg-green-600 text-white py-2 px-10 rounded-lg transition"
          onClick={() => setSuccess(false)}
        >
          Continue Shopping
        </NavLink>
      </div>
    </div>
  )}

    </div>
  );
}



