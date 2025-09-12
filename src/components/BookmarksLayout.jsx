import { Outlet } from "react-router";
import Map from "./Map";
import { useBookmarks } from "../contexts/BookmarksProvider";

export default function BookmarksLayout() {
  const { bookmarks } = useBookmarks();

  return (
    <div className="app-layout">
      <div className="app-sidebar">
        <Outlet />
      </div>
      <Map markersLocation={bookmarks} />
    </div>
  );
}
