import { useNavigate, useParams } from "react-router";
import { useBookmarks } from "../contexts/BookmarksProvider";
import { useEffect } from "react";
import Loader from "./Loader";
import ReactCountryFlag from "react-country-flag";

export default function SingleBookmark() {
  const { id } = useParams();
  const { getCurrentBookmark, currentBookmark, isLoadingCurrentBookmark } = useBookmarks();
  const navigate = useNavigate();

  useEffect(() => {
    getCurrentBookmark(id);
  }, [id]);

  if (isLoadingCurrentBookmark) return <Loader />;

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="btn btn--back"
        style={{ marginBottom: "1rem" }}
      >
        &larr; Back
      </button>
      <div className="bookmarkItem">
        <div>
          <ReactCountryFlag svg countryCode={currentBookmark.countryCode} />
          &nbsp; <strong>{currentBookmark.cityName}</strong>
        </div>
        <span>{currentBookmark.country}</span>
      </div>
    </div>
  );
}
