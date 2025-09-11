import { Link } from "react-router";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";

export default function LocationsList() {
  const { data: locations, isLoading: isLoadingLocations } = useFetch(
    "http://localhost:5000/hotels",
    ""
  );

  if (isLoadingLocations) return <Loader />;

  return (
    <div className="nearbyLocation">
      <h2>Discover Hotels</h2>

      <div className="locationList">
        {locations.map((location) => {
          return (
            <Link
              to={`/hotels/${location.id}?lat=${location.latitude}&lng=${location.longitude}`}
              key={location.id}
              className="locationItem"
            >
              <img src={location.thumbnail_url} alt={location.name} />
              <div className="locationItemDesc">
                <p className="location">{location.smart_location}</p>
                <p className="name">{location.name}</p>
                <p className="price">
                  €&nbsp;{location.price}&nbsp; <span>night</span>
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
