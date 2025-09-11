import { Link } from "react-router";
import Loader from "./Loader";
import { useHotels } from "../contexts/HotelsProvider";

export default function Hotels() {
  const { hotels, isLoadingHotels, currentHotel } = useHotels();

  if (isLoadingHotels) return <Loader />;

  return (
    <div className="searchList">
      <h2>{hotels.length} Rooms Found for You</h2>
      {hotels.map((hotel) => {
        return (
          <Link
            to={`/hotels/${hotel.id}?lat=${hotel.latitude}&lng=${hotel.longitude}`}
            key={hotel.id}
          >
            <div className={`searchItem ${hotel.id === currentHotel?.id ? "current-hotel" : ""}`}>
              <img src={hotel.thumbnail_url} alt={hotel.name} />

              <div className="searchItemDesc">
                <p className="location">{hotel.smart_location}</p>
                <p className="name">{hotel.name}</p>
                <p className="price">
                  €&nbsp;{hotel.price}&nbsp; <span>night</span>
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
