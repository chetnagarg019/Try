import React from 'react'
import { easeInOut, motion } from "framer-motion"; // corrected import path

import plant1Img from "../assets/img/plant-1.png";
import plant2Img from "../assets/img/plant-2.png";
import leaf from "../assets/img/leaf-3.png";

const About = () => {
  return (
    <div className='bg-green-700 px-4 py-20 sm:px-6 md:px-12 lg:px-24 flex flex-col items-center min-h-screen relative'>

        {/* leaf  */}
        <motion.img 
        initial = {{x:50,opacity:0}}
        whileInView = {{x:0,opacity:1}}
        transition={{duration:0.6,ease:'easeInOut' }}
        viewport={{once:true}}
        src={leaf} alt="leaf" className='w-40 md:w-60 absolute top-1 right-1 overflow-hidden max-sm:hidden' />


      {/* heading here  */}
      <motion.h1 
       initial = {{opacity:0,y:-50}}
      whileInView = {{opacity:1,y:0}}
      transition={{duration:1}}
       viewport={{ once: true, amount: 0.3 }}
      className='text-4xl font-bold text-yellow-500'><i>About us</i></motion.h1>
      <motion.p
       initial = {{opacity:0,y:-50}}
      whileInView = {{opacity:1,y:0}}
      transition={{duration:1,delay:0.2}}
        viewport={{ once: true, amount: 0.3 }}
       className='text-sm text-white font-semibold mt-2'>Follow instruction for more</motion.p>

      {/* first plant section */}
      <div className='flex flex-col md:flex-row items-center gap-6 md:gap-8 justify-center w-full max-w-5xl py-16'>
        
        {/* img  */}
        <motion.img 
          initial = {{opacity:0,x:-150}}
      whileInView = {{opacity:1,x:0}}
      transition={{duration:1}}
       viewport={{ once: true, amount: 0.3 }}
          src={plant1Img} 
          alt="plant"  
          className='w-40 sm:w-56 md:w-64 lg:w-72'
        />

        {/* text */}
        <motion.div
          initial = {{opacity:0,x:150}}
      whileInView = {{opacity:1,x:0}}
      transition={{duration:1}}
       viewport={{ once: true, amount: 0.3 }}
         className='px-2 flex flex-col gap-4 max-w-lg text-center md:text-left'>
          <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white'>
            Make your <span className='text-yellow-400'><br />Organic</span> garden
          </h1>
          <p className='text-sm md:text-base font-semibold text-white leading-relaxed '>
            <i>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda, obcaecati.
              Iusto suscipit harum, dolore quas distinctio nam impedit odio? Earum ipsum asperiores,
              consectetur minus ex perferendis velit blanditiis voluptatem. Eligendi provident voluptas animi?
            </i>
          </p>
        </motion.div>
      </div>

      {/* second plant section (reverse layout) */}
      <div className='flex flex-col md:flex-row-reverse items-center gap-6 md:gap-8  justify-center w-full max-w-5xl '>
        
        {/* img  */}
        <motion.img 
                     initial = {{opacity:0,x:150}}
      whileInView = {{opacity:1,x:0}}
      transition={{duration:1,delay:0.2}}
       viewport={{ once: true, amount: 0.3 }}
          src={plant2Img} 
          alt="plant"  
          className='w-40 sm:w-56 md:w-64 lg:w-72'
        />

        {/* text */}
        <motion.div
           initial={{ opacity: 0, x: -150 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
         className='px-2 flex flex-col gap-4 max-w-lg text-center md:text-left'>
          <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white'>
            Take care of your <span className='text-yellow-400'><br />Healthy</span> plants
          </h1>
          <p className='text-sm md:text-base font-semibold text-white leading-relaxed'>
            <i>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, accusamus.
              Facilis quaerat voluptatum veniam, repellat tempore explicabo eligendi officiis eum.
              Dolorum beatae expedita consequatur ipsum pariatur voluptatibus repellendus.
            </i>
          </p>
        </motion.div>
      </div>

    </div>
  )
}

export default About
