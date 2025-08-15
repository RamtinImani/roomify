import axios from "axios";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import useFetch from "../hooks/useFetch";

const bookmarksContext = createContext();
const BASE_URL = "http://localhost:5000";

export default function BookmarksProvider({ children }) {
  const [currentBookmark, setCurrentBookmark] = useState({});
  const [isLoadingCurrentBookmark, setIsLoadingCurrentBookmark] = useState(false);

  //! fetch bookmarks data
  const { data: bookmarks, isLoading: isLoadingBookmarks } = useFetch(`${BASE_URL}/bookmarks`);

  //! Fetch single Bookmark data based on parameter ID
  async function getCurrentBookmark(id) {
    try {
      setIsLoadingCurrentBookmark(true);
      const { data } = await axios.get(`${BASE_URL}/bookmarks/${id}`);
      setCurrentBookmark(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoadingCurrentBookmark(false);
    }
  }

  return (
    <bookmarksContext.Provider
      value={{
        bookmarks,
        isLoadingBookmarks,
        getCurrentBookmark,
        currentBookmark,
        isLoadingCurrentBookmark,
      }}
    >
      {children}
    </bookmarksContext.Provider>
  );
}

//! Custom hook for bookmarks Context
export function useBookmarks() {
  return useContext(bookmarksContext);
}
