import { useBookmarks } from "../contexts/BookmarksProvider";
import Loader from "./Loader";
import { Link } from "react-router";
import { HiTrash } from "react-icons/hi";
import ReactCountryFlag from "react-country-flag";

export default function Bookmarks() {
  const { bookmarks, isLoadingBookmarks, currentBookmark } = useBookmarks();

  if (isLoadingBookmarks) return <Loader />;

  if (!bookmarks.length) return <h2>You haven't bookmarked any places yet!📌</h2>;

  return (
    <div>
      <h2>Bookmarks List</h2>
      <div className="bookmarkList">
        {bookmarks.map((bookmark) => {
          return (
            <Link
              key={bookmark.id}
              to={`${bookmark.id}?lat=${bookmark.latitude}&lng=${bookmark.longitude}`}
            >
              <div
                className={`bookmarkItem ${
                  bookmark.id === currentBookmark?.id ? "current-bookmark" : ""
                }`}
              >
                <div>
                  <ReactCountryFlag svg countryCode={bookmark.countryCode} />
                  &nbsp; <strong>{bookmark.cityName}</strong>
                  &nbsp; <span>{bookmark.country}</span>
                </div>
                <button>
                  <HiTrash className="trash" />
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
