import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import InputBox from "../compoents/InputBox.jsx";
import Button from "../compoents/Button.jsx";
import { registrationSchema } from "../schema/userSchema.js";
import axios from "axios";

// import { authenticationService } from "../../services";

function RegistrationPage() {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const axiosInstance = axios.create({
    withCredentials: true,
  });

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      fullName: "",
      bioID: "",
      dob: "",
    },
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data) => {
    const userData = {
      email: data.email,
      fullName: data.fullName,
      bioID: data.bioID,
      password: data.password,
      dob: data.dob,
      role: "user",
    };

    // console.log(userData);

    try {
      const response = await axiosInstance.post(
        `${serverUrl}/users/register`,
        userData
      );

      if (response.status === 201) {
        reset();
        navigate("/login");
        toast.success("User Accout Created");
      } else {
        toast.error("User Registration Failed");
      }
    } catch (error) {
      console.log(error)
      const errorMessage =
        error.response?.data?.errors?.errors || error.response?.data?.message || error.message;
      console.log(errorMessage);
      toast.error(errorMessage);
      navigate("/register");
    }
  };

  return (
    <div className="landing-page bg-gradient-to-r from-blue-500 to-purple-600 flex min-h-screen">
      <section className="flex items-center justify-center w-1/2 bg-gradient-to-r from-pink-500 to-orange-400"></section>

      <section className="flex items-center justify-center w-1/2 bg-gray-100 p-5">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Registration Page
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
                {...register("fullName", { required: "fullName is required" })}
                type="text"
                name="fullName"
                placeholder="Enter fullName"
              ></InputBox>

              {errors.fullName && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.fullName.message}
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

            <div className="relative">
              <InputBox
                {...register("dob", { required: "dob is required" })}
                type="date"
                name="dob"
                placeholder="Enter dob"
              ></InputBox>

              {errors.dob && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.dob.message}
                </p>
              )}
            </div>

            <div className="relative">
              <InputBox
                {...register("bioID", { required: "bioID is required" })}
                type="text"
                name="bioID"
                placeholder="Enter bioID"
              ></InputBox>

              {errors.bioID && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.bioID.message}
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
                {isSubmitting ? "Checking..." : "Register"}
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have account
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-700 font-medium ml-1"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default RegistrationPage;
