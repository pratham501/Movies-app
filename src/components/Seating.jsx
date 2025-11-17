import React from "react";
import Seat from "./Seat";
import SeatBlock from "./SeatBlock";
import Button from "./Button";
import { useState } from "react";
const Seating = () => {
  const columns = [1, 2, 3, 4, 5, 6, 7, 8];
  const rows = ["A", "B", "C", "D", "E"];

  const handleClick = () => {};

  return (
    <div className=" h-200 bg-gray-200 flex flex-col items-center gap-8 px-10 py-10">
      <div className="flex flex-col items-center">
        <div className="h-10 w-90 bg-white "></div>
        <p className="uppercase font-light">screen side</p>
      </div>
      <SeatBlock />
    </div>
  );
};

export default Seating;
