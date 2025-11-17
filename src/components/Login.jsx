import React from "react";
import Button from "./Button";

const Login = () => {
  return (
    <>
      <div className="flex flex-col gap-10 justify-center items-center py-20 ">
        <h1 className="text-4xl font-bold">Welcome back</h1>
        <div className=" flex justify-center w-80 h-85  rounded-xl border-gray-400 border-1 shadow-md">
          <div className="flex flex-col gap-10 py-10">
            <input
              type="text"
              placeholder="Username"
              className=" outline-none h-10 bg-gray-200 p-2 rounded "
            />
            <input
              type="password"
              placeholder="Password"
              className="outline-none h-10 p-2 bg-gray-200  rounded"
            />
            <Button name="Login" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
