import { Outlet } from "react-router";
import Map from "./Map";

export default function BookmarksLayout() {
  return (
    <div className="appLayout">
      <div className="sidebar">
        <Outlet />
      </div>
      <Map markersLocation={[]} />
    </div>
  );
}
