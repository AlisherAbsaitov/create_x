import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function SigUp() {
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
    <div className="h-[100vh] w-full bg-blue-700">
      <div className="container mx-auto">
        <div className="w-full h-[100vh] flex justify-center items-center">
          {/* <div className="">
            <h1 className="text-3xl w-[525px] text-white">
              Skoda
            </h1>
            <p className="w-[600px] gap-[15px] text-white">
              See how experienced developers solve problems in real-time.
              Watching scripted tutorials is great, but understanding how
              developers think is invaluable.
            </p>
          </div> */}
          <form
            onSubmit={handleSubmit(sumbit)}
            className="w-[400px] bg-white flex flex-col rounded-[14px] gap-[20px] px-[10px] py-[20px]"
          >
            <label className="gap-[5px] flex flex-col text-[15px] relative">
              Namee:
              <input
                {...register("user_name", {
                  required: "First Name cannot be empty",
                })}
                className="border-2 rounded-[10px] px-[8px] py-[5px]"
                type="text"
                placeholder="Ismingizni kiriting..."
              />
              {errors.user_name && (
                <span className="text-red-600 text-[15px] absolute bottom-[-20px] ">
                  {errors.user_name.message}
                </span>
              )}
            </label>

            <label className="gap-[5px] flex flex-col text-[15px] relative">
              Familya:
              <input
                {...register("user_Last_Name", {
                  required: "Familyangiz kiriting",
                })}
                className="border-2 rounded-[10px] px-[8px] py-[5px]"
                type="text"
                placeholder="Famiylangizni kiriting"
              />
              {errors.user_Last_Name && (
                <span className="text-red-600 text-[15px] absolute bottom-[-20px]">
                  {errors.user_Last_Name.message}
                </span>
              )}
            </label>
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
                    return value === password ||  "Parolingizni togri kiriting ";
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
            <label className="gap-[5px] flex flex-col text-[15px] relative">
              Confirm Password:
              <input
                {...register("user_Confirm_Password", {
                  required: "Parolingizni kiriting",
                  validate: (value) => {
                    return value === password ||  "Parolingizni togri kiriting ";
                  },
                })}
                className="border-2 rounded-[10px] px-[8px] py-[5px]"
                type="Password"
                placeholder="Confirm Password"
              />
              {errors.user_Confirm_Password && (
                <span className="text-red-600 text-[15px] absolute bottom-[-20px]">
                  {errors.user_Confirm_Password.message}
                </span>
              )}
            </label>
            <label className="">
              Select country:
              <select
                {...register("user_country", {
                  required: "Biror davlat tanglang",
                })}
              >
                <option value="">Country select</option>
                <option value="USE">USE</option>
                <option value="UK">UK</option>
                <option value="UZB">UZB</option>
              </select>
              {errors.user_country && (
                <span className="text-red-600 left-0 text-[15px] absolute bottom-[-20px]">
                  {errors.user_country.message}
                </span>
              )}
            </label>

            <button className="bg-[#38CC8B] py-[8px] rounded-[10px]">
              Yuborish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
