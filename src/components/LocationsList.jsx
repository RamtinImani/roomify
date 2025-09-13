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
    <div className="locations">
      <h2 className="locations__title">Discover Hotels</h2>

      <div className="locations-list">
        {locations.map((location) => {
          return (
            <Link
              to={`/hotels/${location.id}?lat=${location.latitude}&lng=${location.longitude}`}
              key={location.id}
              className="locations-list__item"
            >
              <img
                src={location.thumbnail_url}
                alt={location.name}
                className="locations-list__item--img"
              />
              <div className="locations-list__item--info">
                <p className="locations-list__item--location">{location.smart_location}</p>
                <p className="locations-list__item--name">{location.name}</p>
                <p className="locations-list__item--price">
                  €&nbsp;{location.price}&nbsp;{" "}
                  <span className="locations-list__item--night">/ night</span>
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
