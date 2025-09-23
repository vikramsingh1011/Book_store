import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../context/Authprovider";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [authUser, setAuthUser] = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    if (isLogin) {
      // Login
      try {
        const response = await axios.post("http://localhost:3000/users/Login", {
          email: data.email,
          password: data.password,
        });
        if (response.data) {
          toast.success("Login successful ✅");
          setAuthUser(response.data.user);
          localStorage.setItem("users", JSON.stringify(response.data.user));
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong!");
      }
    } else {
      // Signup
      try {
        const response = await axios.post("http://localhost:3000/users/Signup", {
          fullName: data.fullName,
          email: data.email,
          password: data.password,
        });
        if (response.data) {
          toast.success("Signup successful ✅");
          setAuthUser(response.data.user);
          localStorage.setItem("users", JSON.stringify(response.data.user));
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong!");
      }
    }
    reset(); // reset form after submit
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Toaster />
      <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-6 shadow-xl px-8 sm:px-20 bg-white dark:bg-gray-800 text-black dark:text-white w-full max-w-md relative">
        
        {/* Back Arrow */}
        <button
          type="button"
          onClick={() => navigate("/")} // <-- fixed to always go home
          className="absolute left-4 top-4 text-2xl font-bold text-gray-700 dark:text-white hover:text-pink-500"
        >
          ←
        </button>

        {/* Header */}
        <h3 className="font-bold text-lg mb-4 text-center">{isLogin ? "Login" : "Signup"}</h3>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name - only for signup */}
          {!isLogin && (
            <div className="mt-2">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="input w-full px-3 py-2 mb-1 border rounded-md outline-none dark:bg-gray-700 dark:text-white"
                {...register("fullName", { required: !isLogin })}
              />
              {errors.fullName && <span className="text-sm text-red-500">Name is required</span>}
            </div>
          )}

          {/* Email */}
          <div className="mt-2">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="input w-full px-3 py-2 mb-1 border rounded-md outline-none dark:bg-gray-700 dark:text-white"
              {...register("email", { required: true })}
            />
            {errors.email && <span className="text-sm text-red-500">Email is required</span>}
          </div>

          {/* Password */}
          <div className="mt-2">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="input w-full px-3 py-2 mb-1 border rounded-md outline-none dark:bg-gray-700 dark:text-white"
              {...register("password", { required: true })}
            />
            {errors.password && <span className="text-sm text-red-500">Password is required</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 w-full bg-pink-500 text-white rounded-md px-4 py-2 hover:bg-pink-700 duration-200"
          >
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <p className="mt-4 text-center">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-blue-500 underline cursor-pointer"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;
