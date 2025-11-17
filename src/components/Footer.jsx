import React from "react";

const Footer = () => {
  return (
    <div>
      <div className="w-full h-1/5 bg-black px-8 py-4 flex flex-col items-center gap-15">
        <div className="w-full flex flex-col items-center">
          <h1 className="text-gray-500 px-4 py-1 bg-black text-xl sm:text-2xl font-bold inline-block">
            Showz
          </h1>
          <div className="border-t w-full border-gray-500"></div>
        </div>
        <div className="flex gap-2">
          <button className="cursor-pointer h-10 w-10 sm:h-15 sm:w-15 text-center rounded-full bg-gray-500 hover:bg-white">
            <i className="sm:text-2xl fa-brands fa-facebook-f "></i>
          </button>
          <button className="cursor-pointer h-10 w-10 sm:h-15 sm:w-15 text-center rounded-full bg-gray-500 hover:bg-white">
            <i className="sm:text-2xl fa-brands fa-instagram "></i>
          </button>
          <button className="h-10 w-10 sm:h-15 sm:w-15 cursor-pointer text-center rounded-full bg-gray-500 hover:bg-white">
            <i className="sm:text-2xl fa-brands fa-x-twitter"></i>
          </button>
          <button className="h-10 w-10 sm:h-15 sm:w-15 cursor-pointer text-center rounded-full bg-gray-500 hover:bg-white">
            <i className="sm:text-2xl fa-brands fa-youtube "></i>
          </button>
        </div>
        <p className="text-gray-600 text-[0.6rem]">
          copyright 2025 @ new soft ltd. ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  );
};

export default Footer;
