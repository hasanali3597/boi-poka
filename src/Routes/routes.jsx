import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../assets/Root/root";
import Erroerpage from "./Erroerpage";
import Home from "../assets/Home/Home";
import About from "../assets/Commponenst/About/About";
import ContactUs from "../assets/Commponenst/ContactUs/ContactUs";
import BookDetails from "../assets/Commponenst/BookDetails/BookDetails";
import ReadBook from "../assets/Commponenst/ReadBook/ReadBook";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <Erroerpage></Erroerpage>,
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/booksData.json"),
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/contactus",
        Component: ContactUs,
      },
      {
        path:'readbook',
        loader:() => fetch('/booksData.json'),
        Component:ReadBook,
      },
      {
        path: "/bookdetails/:bookid",
        loader: () => fetch("/booksData.json"),
        Component: BookDetails,
      },
    ],
  },
]);
