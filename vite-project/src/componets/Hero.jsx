import React from "react";

const Hero = () => {
  return (
    <div>
      <div className="relative h-[60vh] md:h-[75vh] overflow-hidden rounded-b-lg">
        <div
          className="absolute inset-0 opacity-100 z-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(6,6,7,0.7), rgba(6,6,7,0.2)), url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW92aWUlMjBwb3N0ZXJ8ZW58MHx8MHx8fDA%3D')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto h-full flex items-center p-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold">Movies Title</h2>
              <p className="mt-4 line-clamp-3 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo,
                repellendus.
              </p>
              <div className="mt-6 flex gap-3">
                <button className="bg-white text-black px-4 py-2 rounded-md font-semibold">
                  Play
                </button>
                <button className="bg-gray-700  px-4 py-2 rounded-md font-semibold">
                  MyList
                </button>
              </div>
            </div>
          </div>
        </div>
         <div
          className="absolute inset-0 opacity-100 z-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(6,6,7,0.7), rgba(6,6,7,0.2)), url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW92aWUlMjBwb3N0ZXJ8ZW58MHx8MHx8fDA%3D')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto h-full flex items-center p-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold">Movies Title</h2>
              <p className="mt-4 line-clamp-3 ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo,
                repellendus.
              </p>
              <div className="mt-6 flex gap-3">
                <button className="bg-white text-black px-4 py-2 rounded-md font-semibold">
                  Play
                </button>
                <button className="bg-gray-700  px-4 py-2 rounded-md font-semibold">
                  MyList
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
