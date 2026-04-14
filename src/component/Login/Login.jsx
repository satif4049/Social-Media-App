import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import * as zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod";
import axios from 'axios';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import swal from 'sweetalert';
import { ClipLoader } from "react-spinners";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { AuthContext } from '../Context/AuthContext';

const schemaLogin = zod.object({
  email: zod.string().nonempty("email is required")
    .email("Invalid email format"),

  password: zod
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
      "Password must contain uppercase, lowercase, number and special character"
    )
});

export default function Login() {

  const [succes, setSucces] = useState(false)
  const [isError, setError] = useState(false)
  const [isLoding, setIsLoding] = useState(false)
  const { resetUserToken } = useContext(AuthContext)
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: zodResolver(schemaLogin),
    mode: "onChange"
  })

  const { register, handleSubmit } = form
  function handleLogin(value) {
    setIsLoding(true);
    axios.post(`https://route-posts.routemisr.com/users/signin`, value)
      .then(res => {
      
        const userToken = res.data.data.token;
        resetUserToken(res.data.data.token)
        localStorage.setItem('Tkn', res.data.data.token);
        setSucces(true)
        swal({
          title: "Success!",
          text: "Welcome back!",
          icon: "success",
          timer: 2000,
          buttons: false
        }).then(() => {
          navigate("/")
        });

        setTimeout(() => {
          setSucces(false)
        }, 2000)
      })
      .catch(err => {
       

        if (err.response) {
        
          setError(true)

          swal({
            title: "warning!",
            text: err.response?.data?.message || "Something went wrong",
            icon: "error",
            timer: 2000,
            buttons: false
          })
          setTimeout(() => {
            setError(false)
          }, 3000)
        }
      }
      ).finally(() => setIsLoding(false)
      )
  }

  return (
    <>
      <div className=" flex overflow-hidden bg-gradient-to-br from-pink-50 via-gray-100 to-pink-50">
        <div className="min-h-screen w-1/2 flex items-center justify-center  px-4 py-12">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-gray-400 mb-8">
              Create Account
            </h1>
            <div className=" flex my-7">
              <button className="w-full w-1/2 flex items-center justify-center gap-3 mx-2 bg-gradient-to-r from-pink-600 to-gray-400   hover:bg-gradient-to-l hover:from-pink-600 hover:to-gray-400 border-gray-300 text-white py-3.5 px-4 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200 font-medium shadow-sm disabled:opacity-60 disabled:cursor-not-allowed">
                <FcGoogle className="text-2xl" />
                Google
              </button>

              <button className="w-full w-1/2 mx-2 flex items-center justify-center gap-3  bg-gradient-to-r from-pink-600 to-gray-400   hover:bg-gradient-to-l hover:from-pink-600 hover:to-gray-400 text-white py-3.5 px-4 rounded-xl  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-medium shadow-sm disabled:opacity-60 disabled:cursor-not-allowed">
                <FaFacebookF className="text-2xl" />
                Facebook
              </button>
            </div>

            <form onSubmit={handleSubmit(handleLogin)} className="space-y-6 ">
              <div className="relative">
                <input
                  {...register("email")}
                  type="email"
                  
                  id="email"
                  className="block w-full px-4 py-3 text-gray-700 bg-transparent border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none peer transition-all duration-200"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute text-sm text-gray-500 duration-300 transform -translate-y-10 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-indigo-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-10 left-1 pointer-events-none"
                >
                  Email Address
                </label>
              </div>

              <div className="relative">
                <input
                  {...register("password")}
                  type="password"
                  id="password"
                  className="block w-full px-4 py-3 text-gray-700 bg-transparent border border-gray-300 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none peer transition-all duration-200"
                  placeholder=" "
                />
                <label
                  htmlFor="password"
                  className="absolute text-sm text-gray-500 duration-300 transform -translate-y-10 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-indigo-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-10 left-1 pointer-events-none"
                >
                  Password
                </label>
              </div>
              <button
                type="submit"
                disabled={isLoding}
                className="w-full py-3.5 px-4 mt-6 text-white font-semibold text-lg bg-gradient-to-r from-pink-600 to-gray-400 rounded-xl"
              >
                {isLoding ? <ClipLoader size={25} color="#fff" /> : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/Register"
                className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-gray-400 hover:text-gray-700 font-medium"
              >
                Register
              </Link>
            </p>
          </div>
        </div>

        <div className="w-1/2 min-h-screen">
          <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-6 py-12">
            <div className="relative z-10 max-w-3xl w-full text-center space-y-10">
              <h1 className="text-7xl sm:text-8xl md:text-[9rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-gray-400 animate-pulse-slow select-none">
                Welcome
              </h1>

              <div className="space-y-5">
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
                  Hey there!
                </h2>

                <p className="text-lg sm:text-xl text-gray-700 max-w-xl mx-auto leading-relaxed">
                  Good to see you again. Ready when you are~
                </p>
              </div>
            </div>

            <p className="absolute bottom-8 text-sm text-gray-600 opacity-70">
              Your space is waiting
            </p>
          </div>
        </div>
      </div>
    </>
  );
}





