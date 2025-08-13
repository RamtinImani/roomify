import { useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";

export default function SingleHotel() {
  //! Access to hotel ID via web address
  const { id } = useParams();
  //! Fetch single hotel data based on parameter ID
  const { data: currentHotel, isLoading } = useFetch(`http://localhost:5000/hotels/${id}`);

  if (isLoading) return <Loader />;

  return (
    <div className="room">
      <div className="roomDetail">
        <h2>{currentHotel.name}</h2>
        <div>
          {currentHotel.number_of_reviews} reviews - {currentHotel.smart_location}
        </div>
        <img src={currentHotel.xl_picture_url} alt={currentHotel.name} />
      </div>
    </div>
  );
}
