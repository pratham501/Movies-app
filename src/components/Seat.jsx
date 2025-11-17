import React, { useEffect } from "react";
import { useState } from "react";

const Seat = (props) => {
  let bgColor = "bg-white";
  let cursorStyle = "hover: bg-green-500 cursor-pointer";

  if (props.status == "booked") {
    bgColor = "bg-gray-500";
    cursorStyle = "cursor-default";
  } else if (props.status == "selected") {
    bgColor = "bg-green-500";
  }

  return (
    <div>
      <div
        className={`h-5 w-5 sm:h-7 sm:w-8 text-[0.7rem] border-1 p-1 ${cursorStyle} ${bgColor}`}
        onClick={() => (props.status != "booked" ? props.onClick() : null)}
      >
        {props.name}
      </div>
    </div>
  );
};

export default Seat;
