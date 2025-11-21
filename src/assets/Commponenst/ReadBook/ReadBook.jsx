import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook, getStoreWishlist } from "../Utility/addToLocalST";
import Book from "../../Pages/Book";

const ReadBook = () => {
  const [readlist, setReadList] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("");

  const data = useLoaderData();
  //   console.log(sort);

  useEffect(() => {
    const storeBookData = getStoredBook();
    const convertStoreData = storeBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertStoreData.includes(book.bookId)
    );
    setReadList(myReadList);
  }, []);

  useEffect(() => {
    const wishlistStoreData = getStoreWishlist();
    const convertWishlistData = wishlistStoreData.map((id) => parseInt(id));
    const myWishlistList = data.filter((b) =>
      convertWishlistData.includes(b.bookId)
    );
    setWishlist(myWishlistList);
  }, []);

  const handelsort = (type) => {
    setSort(type);
    if (type === "Pages") {
      const sortdByPages = [...readlist].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortdByPages);
    }
    if (type === "Ratings") {
      const sortdByRiting = [...readlist].sort((a, b) => a.rating - b.rating);
      setReadList(sortdByRiting);
    }
  };

  return (
    <div>
      <div className="dropdown dropdown-right dropdown-center">
        <div tabIndex={0} role="button" className="btn m-1">
          Sort BY ➡️ {sort ? sort : ""}
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <a onClick={() => handelsort("Pages")}>Pages</a>
          </li>
          <li>
            <a onClick={() => handelsort("Ratings")}>Ratings</a>
          </li>
        </ul>
      </div>
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>
            Read List {readlist.length}
            <div className="flex flex-wrap justify-center gap-4 mx-auto">
              {readlist.map((b) => (
                <Book key={b.bookId} bookData={b}></Book>
              ))}
            </div>
          </h2>
        </TabPanel>
        <TabPanel>
          <h2>Wishlist {wishlist.length}</h2>
          <div className="flex flex-wrap justify-center gap-4 mx-auto">
            {wishlist.map((b) => (
              <Book key={b.bookId} bookData={b}></Book>
            ))}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadBook;
