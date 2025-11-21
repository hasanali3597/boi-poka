import React, { use } from "react";
import { FaStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";

const Book = ({ bookData }) => {
  const { author, image, category, rating, bookId, totalPages } = bookData;
  // console.log(bookData);
  return (
    <Link to={`/bookdetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm hover-3d">
        <figure className="p-3 bg-[#f2f2f2]">
          <img className="h-50" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {author}
            <div className="badge badge-secondary">Pages : {totalPages}</div>
          </h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-between">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">
              {rating}
              <FaStarHalfStroke />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
