import { Outlet } from "react-router";
import Map from "./Map";
import { useHotels } from "../contexts/HotelsProvider";

export default function AppLayout() {
  const { hotels } = useHotels();

  return (
    <div className="app-layout">
      <div className="app-sidebar">
        <Outlet />
      </div>
      <Map markersLocation={hotels} />
    </div>
  );
}
