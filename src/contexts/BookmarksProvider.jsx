import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const bookmarksContext = createContext();
const BASE_URL = "http://localhost:5000";

export default function BookmarksProvider({ children }) {
  const [currentBookmark, setCurrentBookmark] = useState({});
  const [bookmarks, setBookmarks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  //! Fetch bookmarks data
  useEffect(() => {
    async function fetchBookmarks() {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`${BASE_URL}/bookmarks`);
        setBookmarks(data);
      } catch (error) {
        setBookmarks([]);
        toast.error(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchBookmarks();
  }, []);

  //! Fetch single bookmark data based on parameter ID
  async function getCurrentBookmark(id) {
    try {
      setIsLoading(true);
      const { data } = await axios.get(`${BASE_URL}/bookmarks/${id}`);
      setCurrentBookmark(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  //! Create new bookmark
  async function createNewBookmark(newBookmark) {
    try {
      setIsLoading(true);
      const { data } = await axios.post(`${BASE_URL}/bookmarks`, newBookmark);
      setBookmarks((prevBookmarks) => [...prevBookmarks, data]);
      setCurrentBookmark(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  //! Delete bookmark based on bookmark ID
  async function deleteBookmark(bookmarkId) {
    try {
      setIsLoading(true);
      await axios.delete(`${BASE_URL}/bookmarks/${bookmarkId}`);
      setBookmarks((prevBookmarks) =>
        prevBookmarks.filter((bookmark) => bookmark.id !== bookmarkId)
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <bookmarksContext.Provider
      value={{
        bookmarks,
        currentBookmark,
        isLoading,
        getCurrentBookmark,
        createNewBookmark,
        deleteBookmark,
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
