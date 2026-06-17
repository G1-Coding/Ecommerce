import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import logo from "../json/logo.png";
import { BsCartCheck } from "react-icons/bs";
import LoginModal from "../page/LoginModal";
import RegisterModal from "../page/RegisterModal";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const navStyle = ({ isActive }) => `
    transition duration-200 ${
      isActive ? "text-yellow-500 underline" : "hover:text-yellow-300"
    }
  `;
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location]);

  const [cartCount, setCartCount] = useState(0);
  useEffect(() => {
    const getCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const total = cart.reduce((sum, item) => sum + item.stock, 0);
      setCartCount(total);
    };
    getCartCount();
    window.addEventListener("cartUpdate", getCartCount);
    return () => {
      window.removeEventListener("cartUpdate", getCartCount);
    };
  }, []);

  return (
    <>
      <nav className="bg-[#007f73] text-white fixed top-0 left-0 w-full z-50 shadow-md">
        <div className="px-4 flex justify-between items-center h-16">
          {/* Logo */}
          <div>
            <img src={logo} className="w-[140px] sm:w-[180px]" alt="" />
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-[22px] font-semibold">
            <NavLink to={"/"} end className={navStyle}>
              Home
            </NavLink>
            <NavLink to={"/about"} className={navStyle}>
              About
            </NavLink>
            <NavLink to={"/contact"} className={navStyle}>
              Contact
            </NavLink>
          </div>
          <div className="hidden lg:flex gap-3 mr-6">
            <div className="text-2xl flex items-center mr-3 relative">
              <NavLink to={"/cart"}>
                <BsCartCheck />
              </NavLink>
              <div className="w-5 h-5 flex justify-center items-center rounded-full bg-red-500 absolute top-0 -right-3.5 text-[11px] text-white font-bold">
                {cartCount}
              </div>
            </div>
            <button
              onClick={() => setShowLogin(true)}
              className="px-4 py-1 border-white border rounded-md hover:bg-white hover:text-black transition"
            >
              Login
            </button>
            <button
              onClick={() => setShowRegister(true)}
              className="px-4 py-1 border-white border rounded-md hover:bg-white hover:text-black transition"
            >
              Register
            </button>
          </div>

          {/* Mobile Button */}
          <button className="md:hidden text-2xl" onClick={() => setOpen(true)}>
            <IoMenu className="text-3xl" />
          </button>
        </div>

        {/* Overlay */}
        {open && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-[#007f73] text-white z-50 transform transition-transform duration-300 
          ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Close Button */}
          <div className="flex justify-between items-center p-4 border-b">
            <span className="font-bold text-2xl">Menu</span>
            <button onClick={() => setOpen(false)}>
              <IoClose className="text-3xl" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col p-4 gap-4 text-2xl font-semibold">
            <NavLink
              onClick={() => setOpen(false)}
              end
              className={navStyle}
              to={"/"}
            >
              Home
            </NavLink>
            <NavLink
              onClick={() => setOpen(false)}
              className={navStyle}
              to={"/about"}
            >
              About
            </NavLink>
            <NavLink
              onClick={() => setOpen(false)}
              className={navStyle}
              to={"/contact"}
            >
              Contact
            </NavLink>
          </div>
          {/* {mobile button} */}
          <div className="p-4 flex flex-col gap-3">
            <div className="text-2xl flex items-center mr-3 relative">
              <NavLink to={"/cart"}>
                <BsCartCheck />
              </NavLink>
              <div className="w-5 h-5 flex justify-center items-center rounded-full bg-red-500 absolute -top-1 left-4 text-[11px] text-white font-bold">
                {cartCount}
              </div>
            </div>
            <button className="border px-4 py-2 rounded-md hover:bg-white hover:text-black outline-0" onClick={() => setShowLogin(true)}>
              Loing
            </button>
            <button className="border px-4 py-2 rounded-md hover:bg-white hover:text-black outline-0" onClick={() => setShowRegister(true)}>
              Register
            </button>
          </div>
        </div>
      </nav>
      <LoginModal show={showLogin} onClose={() => setShowLogin(false)}/>
      <RegisterModal show={showRegister} onClose={() => setShowRegister(false)}/>
      {/* Padding top for page content so it doesn't go under navbar */}
      <div className="pt-16"></div>
    </>
  );
}
