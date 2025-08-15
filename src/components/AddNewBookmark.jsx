import ReactCountryFlag from "react-country-flag";
import { useNavigate } from "react-router";
import useUrlLocation from "../hooks/useUrlLocation";

export default function AddNewBookmark() {
  const navigate = useNavigate();
  const [lat, lng] = useUrlLocation();
  console.log(lat, lng);

  const handleAddNewBookmark = (event) => {
    event.preventDefault();
  };

  return (
    <div>
      <h2>Bookmark New Location</h2>
      <form action="" onSubmit={handleAddNewBookmark}>
        <div className="formControl">
          <label htmlFor="cityName">City:</label>
          <input type="text" name="cityName" id="cityName" />
        </div>
        <div className="formControl">
          <label htmlFor="country">Country:</label>
          <input type="text" name="country" id="country" />
          <ReactCountryFlag className="flag" svg countryCode="IR" />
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
