import { useNavigate } from "react-router";
import useUrlLocation from "../hooks/useUrlLocation";
import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./Loader";
import toast from "react-hot-toast";
import ReactCountryFlag from "react-country-flag";

//!  Free Client-Side Reverse Geocode to City API
const BASE_GEOCODING_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

export default function AddNewBookmark() {
  const navigate = useNavigate();
  const [lat, lng] = useUrlLocation();
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [isLoadingGeoCoding, setIsLoadingGeoCoding] = useState(false);

  //! Fetch location data and converts user’s current latitude and longitude into structured locality data
  useEffect(() => {
    if (!lat || !lng) return;

    async function fetchLocationData() {
      try {
        setIsLoadingGeoCoding(true);
        const { data } = await axios.get(`${BASE_GEOCODING_URL}?latitude=${lat}&longitude=${lng}`);
        console.log(data);

        if (!data.countryCode)
          throw new Error("This location is not a city! Please click somewhere else.");

        setCityName(data.city || data.locality || "");
        setCountry(data.countryName);
        setCountryCode(data.countryCode);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setIsLoadingGeoCoding(false);
      }
    }
    fetchLocationData();
  }, [lat, lng]);

  //! Add a new bookmark handler
  const handleAddNewBookmark = (event) => {
    event.preventDefault();
  };

  if (isLoadingGeoCoding) return <Loader />;

  return (
    <div>
      <h2>Bookmark New Location</h2>
      <form action="" onSubmit={handleAddNewBookmark}>
        <div className="formControl">
          <label htmlFor="cityName">City:</label>
          <input
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            type="text"
            name="cityName"
            id="cityName"
          />
        </div>
        <div className="formControl">
          <label htmlFor="country">Country:</label>
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            type="text"
            name="country"
            id="country"
          />
          <ReactCountryFlag className="flag" svg countryCode={countryCode} />
        </div>
        <div className="buttons">
          <button
            onClick={(event) => {
              event.preventDefault();
              navigate(-1);
            }}
            className="btn btn--back"
          >
            &larr; Back
          </button>
          <button type="submit" className="btn btn--primary">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
