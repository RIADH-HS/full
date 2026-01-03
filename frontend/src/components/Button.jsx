import React from "react";
import { motion } from 'framer-motion';

const Button = ({ color, text ,disable}) => {
  return (
    <motion.button
      className={`${color} w-full py-2 rounded-lg shadow-md hover:text-white hover:bg-green-700 text-lg font-semibold 
       cursor-pointer border border-gray-800 ${disable}`}
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1 }}
      transition={{
        duration:200
      }}
      type="submit"
    >
      {text}
    </motion.button>
  );
};

export default Button;
