import React from "react";

const Button = (props) => {
  return (
    <button
      className="px-8 cursor-pointer py-2 bg-yellow-400 rounded text-black"
      onClick={props.onClick}
    >
      {props.name}
    </button>
  );
};

export default Button;
