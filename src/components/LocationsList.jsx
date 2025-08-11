import useFetch from "../hooks/useFetch";
import Loader from "./Loader";

export default function LocationsList() {
  const { data, isLoading } = useFetch("http://localhost:5000/hotels", "");

  if (isLoading) return <Loader />;

  return (
    <div className="nearbyLocation">
      <h2>Nearby Locations</h2>

      <div className="locationList">
        {data.map((location) => {
          return (
            <div key={location.id} className="locationItem">
              <img src={location.thumbnail_url} alt={location.name} />
              <div className="locationItemDesc">
                <p className="location">{location.smart_location}</p>
                <p className="name">{location.name}</p>
                <p className="price">
                  €&nbsp;{location.price}&nbsp; <span>night</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
