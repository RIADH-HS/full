import React from 'react'
import {motion} from 'framer-motion' 
const FramerMotion = ({background ,top,left,size,delay}) => {
  return (
    <motion.div
      className={`absolute ${background} rounded-full blur-lg `}
      style={{ width: size, height: size , top:top ,left:left }}
      animate={{ y: ["0%", "100%", "0%"], x: ["0%", "100%", "0%"], rotate: [0, 360, 0] }}
      transition={{
        duration: 20,
        ease: "linear",
        repeat: Infinity,
        delay
      }}
      aria-hidden="true"
      />
      
    
  );
};

export default FramerMotion
