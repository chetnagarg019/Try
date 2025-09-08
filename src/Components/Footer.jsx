import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaLeaf,
} from "react-icons/fa";

import { easeInOut, motion } from "framer-motion"; // corrected import path

const Footer = () => {
  return (
    // <div className="bg-red-300 pt-10 sm:pt-20 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 border-2 border-black">
    <div className="bg-yellow-100 pt-10 sm:pt-20 px-4 sm:px-10 lg:px-24 xl:px-40">



      

      <motion.div 
         initial = {{opacity:0,y:-150}}
      whileInView = {{opacity:1,y:0}}
      transition={{duration:1}}
       viewport={{ once: true, amount: 0.3 }}
      className="flex justify-center items-center flex-col gap-8 ">
        {/* icons with side lines */}
        <div className="flex items-center w-full max-w-5xl mx-auto">
          <div className="flex-1 border-t border-green-900"></div>

          <div className="flex gap-6 text-green-900 text-2xl px-4">
            <FaFacebook className="hover:text-[#ffd60a] cursor-pointer" />
            <FaTwitter className="hover:text-[#ffd60a] cursor-pointer" />
            <FaInstagram className="hover:text-[#ffd60a] cursor-pointer" />
            <FaLinkedin className="hover:text-[#ffd60a] cursor-pointer" />
          </div>

          <div className="flex-1 border-t border-green-900"></div>
        </div>

        {/* links and png image */}
        <div className="flex flex-col md:flex-row justify-evenly items-start w-full mt-10 gap-6">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <FaLeaf className="text-4xl md:text-6xl text-green-900" />
            <h1
              style={{ fontFamily: "cursive", fontStyle: "italic" }}
              className="text-2xl md:text-md text-green-900 font-bold"
            >
              <i>IndorePlants.</i>
            </h1>
          </div>

          <div className="flex flex-col">
            <h2 className="text-xl text-green-900 font-bold mb-4">Quick Link</h2>
            <li className="list-none text-md text-green-900 font-medium">Plants</li>
            <li className="list-none text-md text-green-900 font-medium">Flowers</li>
            <li className="list-none text-md text-green-900 font-medium">Gardening</li>
            <li className="list-none text-md text-green-900 font-medium">Seeds</li>
            <li className="list-none text-md text-green-900 font-medium">Shipping</li>
          </div>

          <div className="flex flex-col">
            <h2 className="text-xl text-green-900 font-bold mb-4">Popular Services</h2>
            <li className="list-none text-md text-green-900 font-medium">Tree Planting</li>
            <li className="list-none text-md text-green-900 font-medium">Grass Cutting</li>
            <li className="list-none text-md text-green-900 font-medium">Weeds Control</li>
            <li className="list-none text-md text-green-900 font-medium">Project</li>
          </div>

          <div className="flex flex-col">
            <h2 className="text-xl text-green-900 font-bold mb-4">Contact Us</h2>
            <li className="list-none text-md text-green-900 font-medium">+88 33 78 901</li>
            <li className="list-none text-md text-green-900 font-medium mb-4">
              example@gmail.com
            </li>
            <li className="list-none text-md text-green-900 font-medium">
              1234 Tailwind Ave, CSS City
            </li>
            <li className="list-none text-md text-green-900 font-medium">
              Webland 56789, USA
            </li>
          </div>
        </div>

      </motion.div>
        {/* bottom line + copyright */}
         <motion.p
            initial = {{opacity:0,y:-150}}
      whileInView = {{opacity:1,y:0}}
      transition={{duration:1,delay:1}}
       viewport={{ once: true, amount: 0.3 }}
          className="text-green-900 text-sm font-medium text-center py-8">
          © {new Date().getFullYear()} IndorePlants. All Rights Reserved.
        </motion.p>
    </div>
  );
};

export default Footer;
