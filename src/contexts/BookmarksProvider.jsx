import axios from "axios";
import { createContext, useContext, useEffect, useReducer } from "react";
import toast from "react-hot-toast";

const bookmarksContext = createContext();
const BASE_URL = "http://localhost:5000";

//! Reducer Initial States
const initialState = {
  bookmarks: [],
  currentBookmark: {},
  isLoading: false,
  error: null,
};

//! Reducer Function
function bookmarksReducer(state, { type, payload }) {
  switch (type) {
    case "loading":
      return { ...state, isLoading: true };
    case "bookmarks/loaded":
      return { ...state, isLoading: false, bookmarks: payload };
    case "bookmark/loaded":
      return { ...state, isLoading: false, currentBookmark: payload };
    case "bookmark/created":
      return {
        ...state,
        isLoading: false,
        bookmarks: [...state.bookmarks, payload],
        currentBookmark: payload,
      };
    case "bookmark/deleted":
      return {
        ...state,
        isLoading: false,
        bookmarks: state.bookmarks.filter((bookmark) => bookmark.id !== payload),
      };
    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: toast.error(payload),
      };

    default:
      throw new Error("Unknown Action");
  }
}

export default function BookmarksProvider({ children }) {
  const [{ bookmarks, currentBookmark, isLoading }, dispatch] = useReducer(
    bookmarksReducer,
    initialState
  );

  //! Fetch bookmarks data
  useEffect(() => {
    async function fetchBookmarks() {
      try {
        dispatch({ type: "loading" });
        const { data } = await axios.get(`${BASE_URL}/bookmarks`);
        dispatch({ type: "bookmarks/loaded", payload: data });
      } catch (error) {
        dispatch({ type: "rejected", payload: error.message });
      }
    }
    fetchBookmarks();
  }, []);

  //! Fetch single bookmark data based on parameter ID
  async function getCurrentBookmark(id) {
    //! Prevent reloading of current bookmark
    if (Number(id) === currentBookmark?.id) return;

    try {
      dispatch({ type: "loading" });
      const { data } = await axios.get(`${BASE_URL}/bookmarks/${id}`);
      dispatch({ type: "bookmark/loaded", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: error.message });
    }
  }
  //! Create new bookmark
  async function createNewBookmark(newBookmark) {
    try {
      dispatch({ type: "loading" });
      const { data } = await axios.post(`${BASE_URL}/bookmarks`, newBookmark);
      dispatch({ type: "bookmark/created", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: error.message });
    }
  }

  //! Delete bookmark based on bookmark ID
  async function deleteBookmark(bookmarkId) {
    try {
      dispatch({ type: "loading" });
      await axios.delete(`${BASE_URL}/bookmarks/${bookmarkId}`);
      dispatch({ type: "bookmark/deleted", payload: bookmarkId });
    } catch (error) {
      dispatch({ type: "rejected", payload: error.message });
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
