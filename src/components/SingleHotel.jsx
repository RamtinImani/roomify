import { useParams } from "react-router";
import Loader from "./Loader";
import { useHotels } from "../contexts/HotelsProvider";
import { useEffect } from "react";

export default function SingleHotel() {
  //! Access to hotel ID via web address
  const { id } = useParams();
  const { getCurrentHotel, currentHotel, isLoadingCurrentHotel } = useHotels();

  //! Get current hotel data based on parameter ID
  useEffect(() => {
    getCurrentHotel(id);
  }, [id]);

  if (isLoadingCurrentHotel) return <Loader />;

  return (
    <div className="location">
      <div className="location__info">
        <h2 className="location__info--name">{currentHotel.name}</h2>
        <div className="location__info--data">
          {currentHotel.number_of_reviews} reviews - {currentHotel.smart_location}
        </div>
        <img
          src={currentHotel.xl_picture_url}
          alt={currentHotel.name}
          className="location__info--img"
        />
      </div>
    </div>
  );
}
