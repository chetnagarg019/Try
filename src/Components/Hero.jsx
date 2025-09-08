import React from "react";
import { motion } from "framer-motion"; // corrected import path

import {
  FaLeaf,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaSeedling,
  FaPagelines,
} from "react-icons/fa";

import homeImg from "../assets/img/home.png";

const Hero = () => {
  return (
    <div
      id="hero"
      className="flex flex-col md:flex-row items-center  px-4 sm:px-8 md:px-12 lg:px-28 py-12 w-full overflow-hidden bg-green-900 min-h-screen"
    >
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, y: -150 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 ,ease:'easeInOut' }}
        className="flex flex-col gap-6 text-center md:text-left w-full md:w-1/2"
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold text-white max-w-xl mx-auto md:mx-0">
          <span className="text-[#ffd60a]">Plants </span>make a positive{" "}
          <span className="text-[#ffd60a]">impact</span> on your environment
        </h1>

        <p className="text-sm sm:text-md md:text-lg text-white font-medium max-w-xl mx-auto md:mx-0">
          <i>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
            sed velit ab facere fuga ipsum dolore esse nam facilis aperiam,
            recusandae natus exercitationem at laborum.
          </i>
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <button className="flex items-center px-6 py-2 rounded bg-[#ffd60a] text-green-900 font-semibold hover:bg-transparent border-2 border-transparent hover:border-[#ffd60a] hover:text-white transition-all">
            Shop Now <FaLeaf className="text-2xl ml-2" />
          </button>

          <button className="flex items-center px-6 py-2 rounded border-2 border-[#ffd60a] text-white font-semibold hover:bg-[#ffd60a] hover:text-green-900 transition-all">
            Know More <FaLeaf className="text-2xl ml-2" />
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 justify-center md:justify-start text-white text-2xl mt-4">
          <FaFacebook className="hover:text-[#ffd60a] cursor-pointer" aria-label="Facebook" role="button" />
          <FaTwitter className="hover:text-[#ffd60a] cursor-pointer" aria-label="Twitter" role="button" />
          <FaInstagram className="hover:text-[#ffd60a] cursor-pointer" aria-label="Instagram" role="button" />
          <FaLinkedin className="hover:text-[#ffd60a] cursor-pointer" aria-label="LinkedIn" role="button" />
        </div>
      </motion.div>

      {/* Right Side */}
      <div className="relative w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
        <motion.img
        initial = {{ scale:0.7,opacity:0}}
        animate = {{scale:1,opacity:1}}
        transition={{duration:1.5,ease:'easeInOut',delay:0.3}}
          src={homeImg}
          alt="home"
          className="w-80 md:w-[400px] lg:w-full h-auto object-contain mx-auto "
        />

        {/* Rotating Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-5 right-5 opacity-40"
        >
          <FaPagelines className="text-3xl text-yellow-500 md:text-5xl sm:block" />
        </motion.div>

        {/* Pulsing Icon */}
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-5 opacity-30"
        >
          <FaSeedling className="text-3xl text-yellow-500 md:text-5xl sm:block" />
        </motion.div>

        {/* Floating Icon */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 opacity-40"
        >
          <FaLeaf className="text-3xl text-yellow-500 md:text-5xl sm:block" />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
