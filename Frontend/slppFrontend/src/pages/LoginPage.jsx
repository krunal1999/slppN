import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import Button from "../compoents/Button";
import InputBox from "../compoents/InputBox";

import { loginSchema } from "../schema/userSchema";
import axios from "axios";

function LoginPage() {
  const navigate = useNavigate();
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axiosInstance.post(
        `${serverUrl}/users/login`,
        data
      );

      if (response.status === 200) {
        const user = response?.data;
        // console.log(user);
        localStorage.setItem("user", JSON.stringify(user));

        if (user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/protected/dashboard");
        }
        toast.success("User Login Success");
      } else if (response.status === 401) {
        toast.error("User Credential Not Match");
        navigate("/login");
      } else {
        toast.error("User Credential Not Match");
        navigate("/login");
      }
    } catch (error) {
      console.log(error.response?.data?.message);

      const errorMessage = error.response?.data?.message || error.message;

      toast.error(errorMessage);
      navigate("/login");
    }
  };

  return (
    <div className="landing-page bg-gradient-to-r from-blue-500 to-purple-600 flex min-h-screen">
      <section className="flex items-center justify-center w-1/2 bg-gradient-to-r from-blue-500 to-purple-600"></section>
      
      <section className="flex items-center justify-center w-1/2 bg-gray-100 p-5">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Login Page
          </h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="relative">
              <InputBox
                {...register("email", { required: "Email is required" })}
                type="text"
                name="email"
                placeholder="Enter Email Address"
              ></InputBox>

              {errors.email && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="relative">
              <InputBox
                {...register("password", { required: "Password is required" })}
                type="password"
                name="password"
                placeholder="Enter Password"
              ></InputBox>

              {errors.password && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex justify-between items-center">
              <Button
                type="submit"
                disabled={isSubmitting}
                bgColor="bg-blue-600"
                textColor="text-white"
                className="w-full"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-medium ml-1"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
