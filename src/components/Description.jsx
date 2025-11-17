import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Button from "./Button";

const Description = () => {
  const { id } = useParams();
  const [description, setDescription] = useState([]);

  const getDescription = async () => {
    const url = `https://www.omdbapi.com/?apikey=b65581c4&i=${id}`;
    const response = await fetch(url);
    const data = await response.json();
    setDescription(data);
    console.log(data);
  };

  document.body.style.backgroundColor = "rgba(255, 251, 235)";

  useEffect(() => {
    getDescription();
  }, []);

  return (
    <>
      <div className="">
        <header className="flex flex-col gap-15 md:gap-30 px-10 py-10 min-[550px]:flex-row">
          <div className="flex justify-center">
            <img className="shadow-lg" src={description.Poster} alt="" />
          </div>
          <div className="flex flex-col justify-between py-10 gap-5">
            <div className="flex flex-col gap-5">
              <h1 className="text-xl sm:text-2xl md:text-5xl font-bold">
                {description.Title}
              </h1>
              <div className="flex gap-3">
                {description.Language?.split(",").map((language) =>
                  language.trim() != "N/A" ? (
                    <p className="bg-black p-1 md:p-2 text-white text-xs inline-block">
                      {language.trim()}
                    </p>
                  ) : (
                    ""
                  )
                )}
              </div>
              <div className="flex text-xs md:text-lg gap-1">
                <p>{description.Runtime}</p>
                <p>•</p>
                <p>{description.Genre}</p>
                <p>•</p>
                <p>{description.Released}</p>
              </div>
            </div>
            <Link
              to="seats"
              className="px-2 py-2 text-xs bg-yellow-400 rounded sm:text-sm sm:px-5 sm:py-3 md:px-7 md:py-4 w-fit"
            >
              Book Now
            </Link>
          </div>
        </header>
        <section className=" px-10 py-18">
          <h1 className="text-2xl sm:text-3xl font-bold">About the movie</h1>
          <p className="max-w-200 py-10">{description.Plot}</p>
          <div className="border-t w-full border-gray-400"></div>
          <h1 className="text-2xl sm:text-3xl font-bold pt-10">Cast</h1>
          <p className="max-w-200 py-10">{description.Actors}</p>
          <div className="border-t w-full border-gray-400"></div>
          <h1 className="text-2xl sm:text-3xl font-bold pt-10">Crew</h1>
          <p className="max-w-200 py-10">
            Director : {description.Director} <br /> Writer :
            {description.Writer != "N/A" ? description.Writer : ""}
          </p>
        </section>
      </div>
    </>
  );
};

export default Description;
