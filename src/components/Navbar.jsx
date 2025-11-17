import React from "react";
import Button from "./Button";
import { useState, useContext } from "react";
import { searchContext } from "../Root";
import { Link } from "react-router-dom";
const Navbar = () => {
  const { search, setSearch } = useContext(searchContext);
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    if (e.key == "Enter") {
      setSearch(input);
    }
  };

  return (
    <div className="flex justify-between items-center py-4 px-4 xs:px-8">
      <div>
        <h1 className="bg-black text-white font-bold md:text-2xl inline-blocks ">
          Show
          <span className=" text-center bg-yellow-400 text-black md:text-2xl font-bold px-1 inline-block">
            z
          </span>
        </h1>
      </div>
      <div className="flex justify-center w-40 lg:w-150 md:w-90 gap-2 items-center rounded border-gray-400 border py-0.5 sm:py-1 md:py-2 px-3">
        <i className="fa-solid fa-magnifying-glass text-xs"></i>
        <input
          className="w-full outline-none text-sm"
          type="text"
          value={input}
          placeholder="Search movies"
          onChange={(e) => {
            setInput(e.target.value);
          }}
          onKeyDown={handleSearch}
        />
      </div>
      <Link
        className="px-2 py-1 text-[0.7rem] bg-yellow-400 rounded sm:px-5 sm:text-am sm:py-2 md:px-7 md:py-3"
        to="/login"
      >
        Sign in
      </Link>
    </div>
  );
};

export default Navbar;
