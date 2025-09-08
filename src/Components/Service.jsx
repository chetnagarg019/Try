import React from 'react';
import { motion } from "framer-motion";

const services = [
  {
    img: 'https://static.vecteezy.com/system/resources/thumbnails/023/485/569/small_2x/green-truck-isolated-illustration-png.png',
    title: "Fast Delivery",
    description: [
      "Quick and reliable delivery of all orders, Track your shipment in real-time.",
    ],
  },
  {
    img: 'https://icones.pro/wp-content/uploads/2022/02/icone-de-service-verte.png',
    title: "Great Customer Service",
    description: [
      "Friendly and responsive support team. We resolve your issues quickly and efficiently.",
    ],
  },
  {
    img: 'https://png.pngtree.com/png-vector/20231130/ourmid/pngtree-a-beauty-plant-in-white-pot-on-background-png-image_10785997.png',
    title: "Original Plants",
    description: [
      "Fresh and authentic plants directly from nurseries. Carefully inspected for quality and health.",
    ],
  },
  {
    img: 'https://static.vecteezy.com/system/resources/previews/045/368/239/non_2x/green-dollar-coin-2d-icon-vector.jpg',
    title: "Affordable Price",
    description: [
      "Competitive pricing for all products. Best value for your money.",
    ],
  },
];

const Service = () => {
  return (
    <div className='bg-green-50 py-16 px-4 sm:px-6 md:px-12 lg:px-24'>
      <div className='w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className='bg-white rounded-xl shadow-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform h-full'
          >
            <img
              src={service.img}
              alt={service.title}
              className='w-16 h-16 mb-4'
            />
            <h3 className='text-xl sm:text-lg text-green-500 font-semibold mb-3'>
              {service.title}
            </h3>
            <ul className='text-gray-700 text-sm sm:text-xs space-y-1'>
              {service.description.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Service;
