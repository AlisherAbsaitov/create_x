import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Sign() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  let password = watch("user_Password");
  console.log(password);

  const sumbit = (data) => {
    console.log(data);
    navigate("/*");
  };

  return (
    <div className="h-[100vh] w-full bg-[url(/bg.jpg)]">
      <div className="container mx-auto">
        <div className="w-full h-[100vh] flex justify-center items-center">
          <div className="">
            <h1 className="text-2x1 text-white ">Sign in</h1>
            <h1 className="">Sign in to your account using email and password provided during registration.</h1>
          </div>
          <form
            onSubmit={handleSubmit(sumbit)}
            className="w-[400px] bg-white flex flex-col rounded-[14px] gap-[20px] px-[10px] py-[20px]"
          >
            <label className="gap-[5px] flex flex-col text-[15px] relative">
              Email:
              <input
                {...register("user_Email_Address", {
                  required: "Emailingizni kiriting",
                  pattern: {
                    value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
                    message: "Email togri kiriting",
                  },
                })}
                className="border-2 rounded-[10px] px-[8px] py-[5px]"
                type="text"
                placeholder="Emailingizni kiriting"
              />
              {errors.user_Email_Address && (
                <span className="text-red-600 text-[15px] absolute bottom-[-20px]">
                  {errors.user_Email_Address.message}
                </span>
              )}
            </label>

            <label className="gap-[5px] flex flex-col text-[15px] relative">
              Password:
              <input
                {...register("user_Password", {
                  required: "Parolingizni kiriting",
                  validate: (value) => {
                    return value === password || "Parolingizni togri kiriting ";
                  },
                })}
                className="border-2 rounded-[10px] px-[8px] py-[5px]"
                type="Password"
                placeholder="Password"
              />
              {errors.user_Password && (
                <span className="text-red-600 text-[15px] absolute bottom-[-20px]">
                  {errors.user_Password.message}
                </span>
              )}
            </label>
             <button className="bg-[#38CC8B] py-[8px] rounded-[10px]">
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

