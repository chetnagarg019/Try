import React from "react";
  import { easeInOut, motion } from "framer-motion";
import cart1Img from "../assets/img/cart-1.png";
import cart2Img from "../assets/img/cart-2.png";
import cart3Img from "../assets/img/cart-3.png";
import cart4Img from "../assets/img/cart-4.png";
import { FaStar, FaRegStar, FaShoppingCart } from "react-icons/fa";

const Choice = () => {
  const data = [
    {
      name: "Nephrolepis exaltata",
      title: "Boston Fern",
      rating: 3, // 5 star me se 3 filled
      Rup: "$5",
      img: cart1Img,
    },
    {
      name: "Spathiphyllum wallisii",
      title: "Peace Lily",
      rating: 4,
      Rup: "$7",
      img: cart2Img,
    },
    {
      name: "Ficus elastica",
      title: "Rubber Plant",
      rating: 5,
      Rup: "$10",
      img: cart3Img,
    },
    {
      name: "Chlorophytum comosum",
      title: "Spider Plant",
      rating: 2,
      Rup: "$4",
      img: cart4Img,
    },
  ];

  return (
    <div className="bg-green-900 px-4 py-20 sm:px-6 md:px-12 lg:px-24 flex flex-col items-center min-h-screen">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-4xl font-bold text-yellow-500 text-center"
      >
        <i>Your Choice Plant</i>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-sm text-white font-semibold mt-2"
      >
        Follow instruction for more
      </motion.p>

      {/* Cards ======================================================================= */}
      <motion.div
       className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12 w-full py-36 sm:gap-12 max-sm:gap-16">
        {data.map((plant, index) => (
          <motion.div
             initial={{ opacity: 0, y: -150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: index * 0.2 ,ease:'easeInOut'}}
            viewport={{ once: true, amount: 0.25 }}
            key={index}
            className=" bg-green-800 rounded-xl shadow-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform relative"
          >
            {/* Image */}
            <img
              src={plant.img}
              alt={plant.title}
              className="w-28 sm:w-32 md:w-40 lg:w-48 object-contain -mt-12 sm:-mt-16 md:-mt-20 lg:-mt-24 "
            />

            {/* Title */}

            <p className="text-lg text-white font-semibold mt-8">
              {plant.name}
            </p>
            <h3 className="text-xl md:text-3xl  font-semibold text-white mb-4 ">
              {plant.title}
            </h3>

            {/* Rating Stars */}
            <div className="flex justify-center mb-3">
              {[...Array(5)].map((_, i) =>
                i < plant.rating ? (
                  <FaStar key={i} className="text-yellow-500" />
                ) : (
                  <FaRegStar key={i} className="text-yellow-500" />
                )
              )}
            </div>

            <div className="flex justify-between items-center w-full mt-4 ">
              {/* Price */}
              <p className="text-lg font-bold text-gray-800 ">{plant.Rup}</p>

              {/* Cart Button */}
              <button className="bg-yellow-400 text-white p-3 rounded hover:bg-yellow-500 transition">
                <FaShoppingCart className="text-lg" />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Choice;
