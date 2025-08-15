import { Outlet } from "react-router";
import Map from "./Map";
import { useBookmarks } from "../contexts/BookmarksProvider";

export default function BookmarksLayout() {
  const { bookmarks } = useBookmarks();

  return (
    <div className="appLayout">
      <div className="sidebar">
        <Outlet />
      </div>
      <Map markersLocation={bookmarks} />
    </div>
  );
}
