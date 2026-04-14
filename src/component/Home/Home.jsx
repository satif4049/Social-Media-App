
import { useContext, useEffect, useState } from 'react'
import axios from "axios";
import { AuthContext } from '../Context/AuthContext'
import PostCard from '../PostCard/PostCard';
import { ClipLoader } from "react-spinners";
import { useQuery } from '@tanstack/react-query';
import PostCreation from '../PostCreate/PostCreate';
// import Home from "../Home/Home";
import Profile from '../profile/Profile';
import { Link } from 'react-router-dom';
// Link

export default function Home() {

  const { userToken } = useContext(AuthContext);
  function getAllPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${userToken}`
      }
    })
  }
  const { data, isError, isLoading, isFetching } = useQuery({
    queryKey: ['getPost'],
    queryFn: getAllPosts,
    refetchOnMount: false,
  })

  const allPosts = data?.data?.data?.posts || []

  if (isLoading) {
    return <div className=' flex justify-center m-auto items-center h-screen'>
      <ClipLoader size={50} color="#000" /></div>
  }

  if (isError) {
    return <h2> error </h2>
  }
  return (
    <>
      <div className=" flex gap-5">
        <div className="w-1/4 ">
          <div className="w-10/12 rounded-3xl m-auto my-8  bg-gradient-to-r from-gray-400 to-pink-600 ">
            <div className="flex items-center gap-3  hover:bg-pink-800 px-4 py-3 rounded-xl cursor-pointer transition">
              <i className="fa-regular fa-star"></i>
              <span className="font-medium">
                <Link to={`/Profile`}>Profile</Link>
              </span>
            </div>
            <div className="flex items-center gap-3  hover:bg-pink-800 px-4 py-3 rounded-xl cursor-pointer transition">
              <i className="fa-solid fa-earth-americas"></i>
              <span className="font-medium">
                <Link to="/">Community</Link>
              </span>
            </div>{" "}
            <div className="flex items-center gap-3  hover:bg-pink-800 px-4 py-3 rounded-xl cursor-pointer transition">
              <i className="fa-solid fa-earth-americas"></i>
              <span className="font-medium">
                <Link to="/ChangePasswordPage">setting</Link>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-7 w-1/2 m-auto my-6">
          <PostCreation />

          {allPosts.map((post) => (
            <PostCard key={post._id} postInfo={post} queryKey={["getPost"]} />
          ))}
        </div>
        <div className="w-1/4">
          <div className=" min-h-screen flex justify-center items-start my-3 p-6">
            <div className=" bg-gradient-to-r from-pink-600 to-gray-400 rounded-2xl shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-user-group text-blue-500"></i>
                  <h2 className="font-semibold text-gray-800">
                    Suggested Friends
                  </h2>
                </div>
                <span className="bg-gray-200 text-gray-600 text-sm px-2 py-0.5 rounded-full">
                  5
                </span>
              </div>
              <div className="mb-4">
                <div className="flex items-center bg-gray-400 rounded-xl px-3 py-2">
                  <i className="fa-solid fa-magnifying-glass text-white mr-2"></i>
                  <input
                    type="text"
                    placeholder="Search friends..."
                    className="bg-gray-400 outline-none w-full text-sm"
                  />
                </div>
              </div>
              {[1].map((item) => (
                <div
                  key={item}
                  className="border border-pink-800 rounded-xl p-3 mb-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src className="w-10 h-10 rounded-full" />

                      <div>
                        <h3 className="font-semibold  text-sm">mohamed</h3>

                        <p className=" text-xs">route user</p>
                      </div>
                    </div>

                    <button className="flex items-center gap-1 bg-gray-200  px-3 py-1 rounded-full text-sm hover:bg-blue-200 transition">
                      <i className="fa-solid fa-user-plus text-xs"></i>
                      Follow
                    </button>
                  </div>

                  <div className="flex gap-2 mt-3 text-xs">
                    <span className="bg-gray-200 px-2 py-1 rounded-full">
                      19 followers
                    </span>

                    <span className="bg-gray-200 px-2 py-1 rounded-full">
                      1 mutual
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

