import React from "react";
import { useLoaderData, useParams } from "react-router";
import { FaStarHalfAlt } from "react-icons/fa";
import { addStoreBD, addWishlist } from "../Utility/addToLocalST";
import { toast } from "react-toastify";

const BookDetails = () => {
  const { bookid } = useParams();
  const bookId = parseInt(bookid);
  const singelBook = useLoaderData();
  const bookData = singelBook.find((b) => b.bookId === bookId);
  // console.log(bookData);

  const {
    image,
    review,
    rating,
    bookName,
    publisher,
    totalPages,
    yearOfPublishing,
    tags,
  } = bookData;

  const handelReadBook = (id) => {
    toast.success("Success Read Book", {
      theme: "dark",
      position: "top-center",
      autoClose: 2000,
    });
    addStoreBD(id);
  };
  const handelWishlist = (id) => {
    toast.success("Success  Wishlist", {
      theme: "dark",
      position: "top-center",
      autoClose: 2000,
    });
    addWishlist(id);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-10">
      <div className="w-full md:w-1/3 flex items-center justify-center">
        <img
          src={image}
          alt="Book Cover"
          className="w-60 rounded-lg shadow-lg"
        />
      </div>
      <div className="flex-1 space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {bookName}
        </h1>

        <p className="text-gray-600 font-semibold">
          By : <span className="font-normal">Awlad Hossain</span>
        </p>

        <p className="text-gray-700 text-lg">Fiction</p>

        <div className="border-b"></div>
        <p className="text-gray-800 font-semibold">Review :</p>
        <p className="text-gray-600 leading-relaxed">{review}</p>
        <div>
          <p className="font-semibold text-gray-800 mb-2">Tag</p>
          <div className="flex gap-3">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              #Young Adult
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              #Identity
            </span>
          </div>
        </div>
        <div className="border-b"></div>

        <div className="space-y-2 text-gray-700">
          <p>
            <strong>Number of Pages :</strong> {totalPages}
          </p>
          <p>
            <strong> Publisher : </strong>
            {publisher}
          </p>
          <p>
            <strong>Year of Publishing :</strong> {yearOfPublishing}
          </p>
          <p className="flex items-center justify-center gap-3">
            <strong>Rating :</strong> {rating} <FaStarHalfAlt />
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-3">
          <button
            onClick={() => handelReadBook(bookId)}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700"
          >
            Read Book
          </button>
          <button
            onClick={() => handelWishlist(bookId)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
