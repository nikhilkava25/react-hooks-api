import React from "react";
import MoviesCard from "./MoviesCard";

const CategoryRow = () => {
  return (
    <div>
      <section className="my-8 w-full">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-lg md:text-xl font-semibold">Popular</h3>

          <div className="flex gap-2">
            <button className="bg-black/40 hover:bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full transition">
              ◀️
            </button>
            <button className="bg-black/40 hover:bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full transition">
              ▶️
            </button>
          </div>
        </div>

        <div className="mt-4 px-4 flex space-x-4 overflow-x-auto py-3 scrollbar-hide">
          <div className="w-[130px] sm:w-[150px] md:w-[180px] lg:w-[200px] flex-shrink-0 hover:scale-105 transition">
            <MoviesCard movie={{
              id:1,
              title:"smaple Movie",
              poster_path:"img.jpg"
          }} />
          </div>
          <div className="w-[130px] sm:w-[150px] md:w-[180px] lg:w-[200px] flex-shrink-0 hover:scale-105 transition">
            <MoviesCard movie={{
              id:3,
              title:"smaple Movie",
              poster_path:"img.jpg"
          }} />
          </div>
          <div className="w-[130px] sm:w-[150px] md:w-[180px] lg:w-[200px] flex-shrink-0 hover:scale-105 transition">
            <MoviesCard movie={{
              id:3,
              title:"smaple Movie",
              poster_path:"img.jpg"
          }} />
          </div>
          <div className="w-[130px] sm:w-[150px] md:w-[180px] lg:w-[200px] flex-shrink-0 hover:scale-105 transition">
            <MoviesCard movie={{
              id:4,
              title:"smaple Movie",
              poster_path:"img.jpg"
          }} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryRow;
