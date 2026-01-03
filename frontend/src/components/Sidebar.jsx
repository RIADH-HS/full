import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 h-screen ">
      <div>
        <h2
          className="w-full text-center py-4 text-2xl font-bold text-transparent mb-4 bg-green-500 italic bg-clip-text cursor-pointer
              "
        >
          <Link to="/dashboard">Your APP</Link>
        </h2>
      </div>

      <ul className="text-center text-white text-xl font-semibold mr-3">
        <li className=" mb-1 rounded-r-full hover:bg-blue-900">
          <Link className=" inline-block w-full py-3 ">Home</Link>
        </li>
        <li className="mb-1">
          <Link className=" inline-block w-full py-3 rounded-r-full hover:bg-blue-900">
            Users
          </Link>
        </li>
        <li className="mb-1">
          <Link className=" inline-block w-full py-3 rounded-r-full hover:bg-blue-900">
            Settings
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
