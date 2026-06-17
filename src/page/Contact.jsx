import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
import { MdMarkEmailRead } from "react-icons/md";
import { FaFacebook } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { BsTelegram } from "react-icons/bs";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 p-5 lg:p-10">
      <h1 className="text-2xl font-semibold text-center mb-10 text-[28px] lg:text-[30px] font-serif text-[#007f73]">
        Contact US
      </h1>

      <div className="flex flex-col lg:flex-row justify-center items-center gap-6">
        {/* LEFT FORM */}
        <div className="bg-white shadow-md p-5 rounded-lg w-full max-w-md">
          <form className="flex flex-col gap-4">
            <input
              className="px-3 py-2 w-full bg-gray-200 shadow rounded-md border-0 outline-0"
              type="text"
              placeholder="Name"
            />

            <input
              className="px-3 py-2 w-full bg-gray-200 shadow rounded-md border-0 outline-0"
              type="email"
              placeholder="Email"
            />

            <textarea
              rows={5}
              className="px-3 py-2 w-full bg-gray-200 rounded-md shadow border-0 outline-0"
              placeholder="Message..."
            ></textarea>

            <button
              type="submit"
              className="w-full px-3 py-2 bg-[#007f73] rounded-md text-white transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* RIGHT CONTACT */}
        <div className="w-full max-w-md lg:h-[350px] bg-white p-5 rounded-lg shadow-md">
          <h1 className="text-center text-[24px] lg:text-[28px] font-semibold font-serif text-[#007f73]">
            Get In Touch
          </h1>

          <div className="flex gap-2 mt-4">
            <FaMapMarkerAlt className="text-rose-500 mt-1" />
            <p className="text-sm lg:text-base">
              168 Walk Street, Phnom Penh, Cambodia
            </p>
          </div>

          <div className="flex gap-2 my-3">
            <FaPhoneVolume className="text-rose-500 mt-1" />
            <p className="text-sm lg:text-base">+855 96 96 989</p>
          </div>

          <div className="flex gap-2">
            <MdMarkEmailRead className="text-rose-500 mt-1" />
            <p className="text-sm lg:text-base">miya168@gmail.com</p>
          </div>

          <h1 className="mt-4 text-[22px] lg:text-[25px] font-semibold font-serif text-[#007f73]">
            Follow US
          </h1>

          {/* SOCIAL */}
          <div className="flex gap-1 mt-3 justify-center lg:justify-start">
            <a href="https://www.facebook.com/seak.ly.416622">
              <FaFacebook size={30} className="text-[#1877F2] text-2xl transform transition duration-300 hover:-translate-y-2 hover:scale-110" />
            </a>

            {/* Instagram Gradient */}
            <svg width="0" height="0">
              <linearGradient
                id="instaGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fccc63" />
                <stop offset="50%" stopColor="#e4405f" />
                <stop offset="100%" stopColor="#833ab4" />
              </linearGradient>
            </svg>

            <FaSquareInstagram
              size={30}
              style={{ fill: "url(#instaGradient)" }}
              className="text-2xl transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer"
            />

            <AiFillTikTok size={30} className="text-black text-2xl transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer" />
            <BsTelegram size={30} className="text-[#0088CC] text-2xl transform transition duration-300 hover:-translate-y-2 hover:scale-110 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
