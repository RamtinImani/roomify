import { Link, useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";

export default function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();
  const destination = searchParams.get("destination");
  const room = JSON.parse(searchParams.get("options"))?.room;

  //! fetch & filter hotels data based on query params
  const { data: hotels, isLoading } = useFetch(
    "http://localhost:5000/hotels",
    `q=${destination || ""}&accommodates_gte=${room || 1}`
  );

  if (isLoading) return <Loader />;

  return (
    <div className="searchList">
      <h2>Search Results ({hotels.length})</h2>
      {hotels.map((hotel) => {
        return (
          <Link
            to={`/hotels/${hotel.id}?lat=${hotel.latitude}&lng=${hotel.longitude}`}
            key={hotel.id}
          >
            <div className="searchItem">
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
