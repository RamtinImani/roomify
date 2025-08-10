import { useState } from "react";
import { HiCalendar, HiSearch } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";

function Header() {
  const [destination, setDestination] = useState("");
  return (
    <header className="header">
      <div className="headerSearch">
        <div className="headerSearchItem">
          <MdLocationOn className="headerIcon locationIcon" />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            type="text"
            className="headerSearchInput"
            id="destination"
            name="destination"
            placeholder="Where to go?"
          />
          <span className="separator"></span>
        </div>

        <div className="headerSearchItem">
          <HiCalendar className="headerIcon dateIcon" />
          <div className="dateDropDown">2025/08/10</div>
          <span className="separator"></span>
        </div>

        <div className="headerSearchItem">
          <div id="optionDropDown">2 Adult(s) - 3 Children - 2 Room(s)</div>
          <span className="separator"></span>
        </div>

        <div className="headerSearchItem">
          <button className="headerSearchBtn">
            <HiSearch className="headerIcon" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
