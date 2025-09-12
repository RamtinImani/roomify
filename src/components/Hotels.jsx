import { Link } from "react-router";
import Loader from "./Loader";
import { useHotels } from "../contexts/HotelsProvider";

export default function Hotels() {
  const { hotels, isLoadingHotels, currentHotel } = useHotels();

  if (isLoadingHotels) return <Loader />;

  return (
    <div className="search-list">
      <h2>{hotels.length} Rooms Found for You</h2>
      {hotels.map((hotel) => {
        return (
          <Link
            to={`/hotels/${hotel.id}?lat=${hotel.latitude}&lng=${hotel.longitude}`}
            key={hotel.id}
          >
            <div
              className={`search-list__item ${
                hotel.id === currentHotel?.id ? "current-hotel" : ""
              }`}
            >
              <img src={hotel.thumbnail_url} alt={hotel.name} className="search-list__img" />

              <div className="search-list__info">
                <p className="search-list__info--location">{hotel.smart_location}</p>
                <p className="search-list__info--name">{hotel.name}</p>
                <p className="search-list__info--price">
                  €&nbsp;{hotel.price}&nbsp; <span className="search-list__info--night">night</span>
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
