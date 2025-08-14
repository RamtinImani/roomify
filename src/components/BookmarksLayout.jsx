import Map from "./Map";

export default function BookmarksLayout() {
  return (
    <div className="appLayout">
      <div className="sidebar">bookmarks sidebar</div>
      <Map markersLocation={[]} />
    </div>
  );
}
