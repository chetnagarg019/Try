import React, { useState } from "react";
import { FaTimes, FaBars } from "react-icons/fa";
import { motion } from "framer-motion"; // corrected import path

const Nav = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex justify-between items-center px-4  sm:px-12 md:px-20 py-4 sticky top-0 z-20 backdrop-blur-xl bg-green-900">
      {/* Logo */}
      <h1 
      style={{ fontFamily: 'cursive', fontStyle: 'italic' }}
      className="text-xl md:text-md text-white font-bold ">
        <i>IndorePlants.</i>
      </h1>

      {/* Links */}
      <div
        className={`flex gap-6 text-white sm:text-sm transition-all duration-300
          ${!sidebarOpen
            ? "max-sm:w-0 max-sm:overflow-hidden"
            : "max-sm:w-60 max-sm:pl-10"}
          md:text-md max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-black/60 max-sm:font-bold`}
      >
        {/* Cross Icon (only mobile) */}
        <FaTimes
          onClick={() => setSidebarOpen(false)}
          className="text-white text-4xl cursor-pointer mt-4 mb-6 sm:hidden"
        />

        {/* Nav Links */}
        <a
          onClick={() => setSidebarOpen(false)}
          href="#"
          className="font-medium md:text-lg max-sm:text-lg hover:text-yellow-400"
        >
          Home
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#"
          className="font-medium md:text-lg max-sm:text-lg hover:text-yellow-400"
        >
          About
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#"
          className="font-medium md:text-lg max-sm:text-lg hover:text-yellow-400"
        >
          Popular
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#"
          className="font-medium md:text-lg max-sm:text-lg hover:text-yellow-400"
        >
          Review
        </a>
      </div>

      {/* Hamburger (only mobile) */}
      <FaBars
        onClick={() => setSidebarOpen(true)}
        className="text-3xl cursor-pointer text-white sm:hidden"
      />
    </div>
  );
};

export default Nav;
