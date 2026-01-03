import React, { useEffect, useState } from "react";
import Input from "../components/Input";
import { Code } from "lucide-react";
import Button from "../components/Button";
import { Auth } from "../store/store";
import { useNavigate } from "react-router-dom";

const VerifyEmail = () => {
  const { verifyemail, isLoading, error, isAuthenticated, user } = Auth();
  const [otp, setData] = useState("");
  const navigate = useNavigate();
  const handleSubmit =async (e) => {
    e.preventDefault();
    try {
      await verifyemail(otp);
    } catch (error) {
      console.log("error in verification email ",error)
    }
  };
  
    useEffect(() => {
      if (isAuthenticated && user?.isVerified) {
        navigate("/dashboard",{replace:true});
      } 
    }, [isAuthenticated,user, navigate]);
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-gray-800 max-w-md w-full opacity-100 backdrop-blur-2xl backdrop-filter rounded-xl  overflow-hidden">
        <div className="p-4">
          <h2 className="text-center text-lg font-bold bg-green-500 bg-clip-text text-transparent mb-4 p-2">
            Verification Code
          </h2>
          <div>
            <form onSubmit={handleSubmit}>
              <Input
                type="text"
                name="code"
                placeholder="6 8 9 0 1 2"
                icon={Code}
                onChange={(e) => setData(e.target.value)}
              />
              {error && (
                <p className="text-red-500 text-sm text-center mb-2 font-semibold">
                  {error}
                </p>
              )}
              <Button
                color="bg-green-500"
                text={isLoading ? "Loading..." : "Verify"}
                disable={isLoading}
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
