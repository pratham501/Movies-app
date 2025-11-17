import React, { createContext, useState } from "react";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const searchContext = createContext();

const Root = () => {
  const [search, setSearch] = useState("despicable");

  return (
    <>
      <searchContext.Provider value={{ search, setSearch }}>
        <Navbar />
        <Outlet />
        <Footer />
      </searchContext.Provider>
    </>
  );
};

export default Root;

export { searchContext };
