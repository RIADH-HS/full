import React, { useEffect, useState } from 'react'
import Input from '../components/Input'
import { Lock, Mail } from 'lucide-react';
import Button from '../components/Button';
import {Link, useNavigate} from "react-router-dom"
import { Auth } from '../store/store';
const Login = () => {
  const { login, isLoading, error ,user,isAuthenticated} = Auth()
  const [data, setData] = useState({
    email: "",
    password:""
  })
  const navigate=useNavigate()

  const handlechange = (e) => {
    setData({
      ...data,
      [e.target.name]:e.target.value
    })
  }
  useEffect(() => {
    if (isAuthenticated) {
      if (user?.isVerified) {
        navigate("/dashboard")
      } else {
        navigate("/verifyemail")
      }
    }
  },[isAuthenticated,user,navigate])
  const handleSubmit = (e) => {
    e.preventDefault()
    login(data)
  }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="max-w-md w-full  bg-gray-800 opacity-100 rounded-2xl shadow-2xl backdrop-filter backdrop-blur-2xl">
        <div className="p-8">
          <h2 className="text-2xl font-semibold w-full text-center  mb-4 text-transparent bg-green-700 bg-clip-text ">
            Login
          </h2>

          <form onSubmit={handleSubmit}>
            <Input
              type="email"
              name="email"
              placeholder="Enter your Email"
              onChange={handlechange}
              icon={Mail}
            />
            <Input
              type="password"
              name="password"
              onChange={handlechange}
              placeholder="***************"
              icon={Lock}
            />
            {error && (
              <p className="text-red-500 text-center text-lg font-semibold mb-4">
                {error}
              </p>
            )}
            <Button
              color="bg-green-800"
              text={isLoading ? "Loading..." : "Login"}
              disable={isLoading}
            />
          </form>
        </div>
        <div className="bg-gray-700 px-3 py-4 text-center rounded-b-lg">
          <p className="text-lg font-semibold text-gray-300">
            You have not an account?
            <Link
              to="/signup"
              className="text-gray-900 pl-1 hover:text-green-500 hover:underline"
            >
              {" "}
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login
