import React from "react";

const Search = () => {
  return (
    <div>
      <div className="relative">
        <input
          type="text"
          placeholder="Search Movies"
          className="bg-gray-600 px-3 py-1 rounded-md text-sm w-48 md:w-64 focus:outline-none"
        ></input>
        <ul className="absolute right-0 mt-2 bg-gray-800 text-sm rounded-md overflow-hidden w-64 overflow-auto">
          <li className="px-3 py-2 hover:bg-gray-700 cursor-pointer">
            Movies Title
          </li>
          <li className="px-3 py-2 hover:bg-gray-700 cursor-pointer">
            Another Movies
          </li>
          <li className="px-3 py-2 hover:bg-gray-700 cursor-pointer">
            Example Movies
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Search;
