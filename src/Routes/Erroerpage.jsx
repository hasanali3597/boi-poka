import React from "react";
import { MdErrorOutline } from "react-icons/md";

const ErrorCard = ({ message = "Something went wrong!" }) => {
  return (
    <div className="max-w-sm mx-auto mt-10 bg-white shadow-2xl rounded-2xl overflow-hidden border border-red-300">
      <div className="w-full h-48 bg-red-50 flex items-center justify-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
          alt="Error Illustration"
          className="h-32 object-contain"
        />
      </div>{" "}
      <div className="p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MdErrorOutline className="text-red-600 text-3xl" />
          <h2 className="text-2xl font-bold text-red-600">Oops!</h2>
        </div>
        <p className="text-gray-700 mb-4">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-transform transform hover:scale-105"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorCard;
