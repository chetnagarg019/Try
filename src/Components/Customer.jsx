import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaRegStar } from "react-icons/fa";
import leaf from "../assets/img/leaf-4.png";

const Customer = () => {
  const customerData = [
    {
      name: "Sophia Johnson",
      title: "Plant Enthusiast",
      feedback: "The plants were fresh and healthy. Loved the packaging!",
      img: "https://randomuser.me/api/portraits/women/1.jpg",
      rating: 5,
    },
    {
      name: "Liam Smith",
      title: "Interior Designer",
      feedback:
        "Perfect for my client’s decor. These plants add life to the room.",
      img: "https://randomuser.me/api/portraits/men/2.jpg",
      rating: 4,
    },
    {
      name: "Olivia Brown",
      title: "Home Gardener",
      feedback: "Affordable and beautiful. I’ll definitely order again.",
      img: "https://randomuser.me/api/portraits/women/3.jpg",
      rating: 5,
    },
    {
      name: "Ethan Davis",
      title: "Landscape Architect",
      feedback:
        "Very good quality plants and on-time delivery. Highly recommended!",
      img: "https://randomuser.me/api/portraits/men/4.jpg",
      rating: 5,
    },
    {
      name: "Ava Wilson",
      title: "Plant Blogger",
      feedback:
        "Loved sharing these plants with my followers. Super aesthetic!",
      img: "https://randomuser.me/api/portraits/women/5.jpg",
      rating: 4,
    },
    {
      name: "Noah Miller",
      title: "Cafe Owner",
      feedback:
        "These plants gave my cafe a refreshing vibe. Customers love it.",
      img: "https://randomuser.me/api/portraits/men/6.jpg",
      rating: 5,
    },
    {
      name: "Isabella Taylor",
      title: "Student",
      feedback: "Bought a small plant for my desk, it’s just perfect!",
      img: "https://randomuser.me/api/portraits/women/7.jpg",
      rating: 4,
    },
    {
      name: "James Anderson",
      title: "Office Worker",
      feedback: "Fast delivery and well-packed. Plant looks great on my table.",
      img: "https://randomuser.me/api/portraits/men/8.jpg",
      rating: 4,
    },
  ];

  const [page, setPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(customerData.length / itemsPerPage);

  const start = page * itemsPerPage;
  const currentData = customerData.slice(start, start + itemsPerPage);

  // slide animation
  const variants = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  };

  return (
    <div className="bg-green-800 px-4 py-20 sm:px-6 md:px-12 lg:px-24 flex flex-col items-center min-h-screen relative">
      {/* Leaf Image */}
      <motion.img
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        viewport={{ once: true }}
        src={leaf}
        alt="leaf"
        className="w-40 md:w-60 absolute top-1 left-1 overflow-hidden max-sm:hidden"
        //w-40 md:80 absolute top-1 right-1 overflow-hidden max-sm:hidden
      />

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-4xl font-bold text-yellow-500 text-center"
      >
        <i>Customer Review</i>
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

      {/* AnimatePresence for sliding effect */}
      <div className="relative w-full max-w-6xl mt-24 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {currentData.map((cust, i) => (
              <div
                key={i}
                className="bg-green-900 rounded-xl shadow-lg p-6 text-center"
              >
                <img
                  src={cust.img}
                  alt={cust.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h3 className="text-lg font-semibold text-yellow-500">
                  {cust.name}
                </h3>
                <p className="text-sm text-white">{cust.title}</p>
                <p className="text-white mt-3">"<i>{cust.feedback}"</i></p>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, idx) =>
                    idx < cust.rating ? (
                      <FaStar key={idx} className="text-yellow-500" />
                    ) : (
                      <FaRegStar key={idx} className="text-yellow-500" />
                    )
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* radio buttons */}
      <div className="flex  space-x-3 py-12">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
              page === i ? "bg-yellow-500 scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Customer;
