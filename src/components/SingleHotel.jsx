import { useParams } from "react-router";
import Loader from "./Loader";
import { useHotels } from "../contexts/HotelsProvider";
import { useEffect } from "react";
import { HiEye, HiLocationMarker } from "react-icons/hi";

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
          <HiEye className="location__info--icon" /> <span>{currentHotel.number_of_reviews}</span>
          <HiLocationMarker className="location__info--icon" />
          <span>{currentHotel.smart_location}</span>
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
