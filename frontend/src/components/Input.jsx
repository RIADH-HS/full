import React from 'react'
const Input = ({icon:Icon,...props}) => {
  return (
    <div className="relative mb-6">
      <div className="absolute pl-3  left-0 top-2 inset-y-0 flex justify-center  pointer-events-none">
        <Icon className="w-5 h-5 text-green-500" />
      </div>
      <input
        {...props}
        className="w-full pl-11 text-white rounded-lg border border-gray-700 h-10
         bg-gray-700 focus:border-green-500 py-2 placeholder:text-gray-400 focus:placeholder:text-transparent 
         focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800"
      />
    </div>
  );
}

export default Input