import React from "react";
import Book from "../Pages/Book";
import { useLoaderData } from "react-router";
import Bannar from "../Commponenst/Banner/Bannar";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);
  return (
    <div>
        <Bannar></Bannar>
      <h1 className="text-3xl font-bold">Book</h1>
      <div className="grid col-span-1 items-center mxat md:grid-cols-2 lg:grid-cols-3 gap-3 ">
        {data.map((bookData) => (
          <Book key={bookData.bookId} bookData={bookData}></Book>
        ))}
      </div>
    </div>
  );
};

export default Home;
