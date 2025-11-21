import React from "react";

const Bannar = () => {
  return (
    <div className="w-full bg-[#f3f3f3] rounded-xl border border-blue-400 p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Books to freshen up <br /> your bookshelf
          </h1>

          <button className="px-6 py-3 bg-green-500 text-white font-semibold rounded-md shadow hover:bg-green-600">
            View The List
          </button>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src="https://i.ibb.co.com/XrdrqXTg/pngwing-1.png"
            alt="Book"
            className="h-64 md:h-80 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Bannar;
