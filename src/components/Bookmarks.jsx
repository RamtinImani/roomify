import { useBookmarks } from "../contexts/BookmarksProvider";
import Loader from "./Loader";
import { Link } from "react-router";
import { HiTrash } from "react-icons/hi";
import ReactCountryFlag from "react-country-flag";

export default function Bookmarks() {
  const { bookmarks, isLoading, currentBookmark, deleteBookmark } = useBookmarks();

  //! Delete Bookmark Handler
  const handleDeleteBookmark = async (event, bookmarkId) => {
    event.preventDefault();
    await deleteBookmark(bookmarkId);
  };

  if (isLoading) return <Loader />;

  if (!bookmarks.length) return <h3>You haven't bookmarked any places yet!📌</h3>;

  return (
    <div>
      <h2>My Bookmarks</h2>
      <div className="bookmarks-list">
        {bookmarks.map((bookmark) => {
          return (
            <Link
              key={bookmark.id}
              to={`${bookmark.id}?lat=${bookmark.latitude}&lng=${bookmark.longitude}`}
            >
              <div
                className={`bookmarks-list__item ${
                  bookmark.id === currentBookmark?.id ? "current-bookmark" : ""
                }`}
              >
                <div>
                  <ReactCountryFlag svg countryCode={bookmark.countryCode} />
                  &nbsp; <strong>{bookmark.cityName}</strong>
                  &nbsp; <span>{bookmark.country}</span>
                </div>
                <button onClick={(event) => handleDeleteBookmark(event, bookmark.id)}>
                  <HiTrash className="bookmarks-list__item--trash" />
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
