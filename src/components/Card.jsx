import React, { useState } from "react";
import { Link } from "react-router-dom";
const Card = (props) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return null;
  }

  return (
    <div className="">
      <Link className="inline-block" to={`movie/${props.id}`}>
        <img
          className="rounded-lg w-40 sm:h-70 sm:w-50"
          src={props.image}
          alt=""
          onError={() => setImageError(true)}
        />
      </Link>
      <div className="mt-5">
        <h1 className="font-bold w-40">{props.title}</h1>
        <p className="font-light">{props.year}</p>
      </div>
    </div>
  );
};

export default Card;
