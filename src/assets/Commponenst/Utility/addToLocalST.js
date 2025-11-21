const getStoredBook = () => {
  const storedBookSTR = localStorage.getItem("readBook");
  if (storedBookSTR) {
    const storedBookData = JSON.parse(storedBookSTR);
    return storedBookData;
  } else {
    return [];
  }
};

const addStoreBD = (id) => {
  const storedBookData = getStoredBook();
  if (storedBookData.includes(id)) {
  } else {
    storedBookData.push(id);
    const bookData = JSON.stringify(storedBookData);
    localStorage.setItem("readBook", bookData);
    console.log(bookData);
  }
};

const getStoreWishlist = () => {
  const storeBookWihL = localStorage.getItem("Wishlist");
  if (storeBookWihL) {
    const storeWishlist = JSON.parse(storeBookWihL);
    return storeWishlist;
  } else {
    return [];
  }
};

const addWishlist = (id) => {
  const storeWishlistData = getStoreWishlist();
  if (storeWishlistData.includes(id)) {
  } else {
    storeWishlistData.push(id);
    const wishlistData = JSON.stringify(storeWishlistData);
    localStorage.setItem("Wishlist", wishlistData);
    // console.log(wishlistData);
  }
};
export { addStoreBD, getStoredBook, addWishlist, getStoreWishlist };
