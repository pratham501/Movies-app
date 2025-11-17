import React, { useContext, useEffect, useState } from "react";
import Card from "./Card";
import { searchContext } from "../Root";

const Movies = () => {
  const [movieData, setMovieData] = useState([]);
  const { search, setSearch } = useContext(searchContext);
  const [response, setResponse] = useState(false);
  const searchMovie = async () => {
    const url = `http://www.omdbapi.com/?apikey=b65581c4&s=${search}`;
    const response = await fetch(url);
    const data = await response.json();
    setMovieData(data.Search);
    setResponse(data?.Response);
  };

  document.body.style.backgroundColor = "rgba(235, 235, 235, 0.614)";

  useEffect(() => {
    searchMovie();
  }, [search]);

  if (response === "False") {
    return (
      <div className="flex justify-center">
        <h1 className="text-3xl font-bold py-18">No data found</h1>
      </div>
    );
  }

  return (
    <>
      <div className="px-30 md:px-40">
        <div className="mx-auto py-10 flex flex-col items-center md:block">
          <h1 className="text-xl lg:text-2xl font-bold">Movies</h1>
          <div className="grid min-[1060px]:grid-cols-3 min-[768px]:grid-cols-2 min-[1325px]:grid-cols-4 gap-10 py-10">
            {movieData?.map((movie) => {
              return (
                <Card
                  title={movie.Title}
                  year={movie.Year}
                  image={movie.Poster}
                  type={movie.Type}
                  id={movie.imdbID}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Movies;
