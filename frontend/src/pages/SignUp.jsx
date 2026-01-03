import React, { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import Input from "../components/Input";
import Button from "../components/Button";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Auth } from "../store/store";
import { useEffect } from "react";

const SignUp = () => {
  const { signup, isLoading, error, isAuthenticated, user } = Auth();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    // إذا اكتشف التطبيق أنك سجلت ولكن لم تفعل الإيميل، وجهه فوراً
    if (isAuthenticated && user && !user.isVerified) {
      navigate("/verifyemail");
    }
  }, [isAuthenticated, user, navigate]);
  //==================== Handle Change =====================
  const handlechange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  //==================== Handle Submit =====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(data);
    } catch (error) {
      console.error("signup failed ", error);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center">
      <motion.div
        className="max-w-md w-full bg-gray-800 shadow-2xl backdrop-filter backdrop-blur-2xl rounded-2xl overflow-hidden"
        initial={{ opacity: 0, x: "-200%" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="p-8">
          <h2 className=" text-2xl mb-4 font-bold bg-green-800 text-center text-transparent bg-clip-text">
            Registration
          </h2>

          <form onSubmit={handleSubmit}>
            <Input
              type="text"
              name="name"
              value={data.name}
              placeholder="Enter your name"
              icon={User}
              onChange={handlechange}
            />

            <Input
              type="email"
              name="email"
              value={data.email}
              placeholder="Enter your Email"
              icon={Mail}
              onChange={handlechange}
            />

            <Input
              type="password"
              name="password"
              value={data.password}
              placeholder="**************"
              icon={Lock}
              onChange={handlechange}
            />
            {error && (
              <p className="text-red-600 text-lg text-center mb-2 font-semibold">
                {error}
              </p>
            )}
            <Button
              color="bg-green-800"
              text={isLoading ? "Registering ... " : "Register"}
              disable={isLoading}
            />
          </form>
        </div>
        <div className="bg-gray-700 px-3 py-4 text-center">
          <p className="text-lg font-semibold text-gray-300">
            You have an account?
            <Link
              to="/login"
              className="text-gray-900 pl-1 hover:text-green-500 hover:underline"
            >
              {" "}
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
