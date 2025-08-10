import { useState } from "react";
import { HiCalendar, HiMinus, HiPlus, HiSearch } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";

export default function Header() {
  const [destination, setDestination] = useState("");
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adult: 1,
    children: 0,
    room: 1,
  });

  return (
    <header className="header">
      <div className="headerSearch">
        {/* search hotels */}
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
        {/* date picker */}
        <div className="headerSearchItem">
          <HiCalendar className="headerIcon dateIcon" />
          <div className="dateDropDown">2025/08/10</div>
          <span className="separator"></span>
        </div>
        {/* hotel options */}
        <div className="headerSearchItem">
          <div id="optionDropDown" onClick={() => setOpenOptions(!openOptions)}>
            2 Adult(s) - 3 Children - 2 Room(s)
          </div>
          {openOptions && <GuestOptionList options={options} />}
          <span className="separator"></span>
        </div>
        {/* search button */}
        <div className="headerSearchItem">
          <button className="headerSearchBtn">
            <HiSearch className="headerIcon" />
          </button>
        </div>
      </div>
    </header>
  );
}

function GuestOptionList() {
  return (
    <div className="guestOptions">
      <GuestOptionItem />
      <GuestOptionItem />
      <GuestOptionItem />
    </div>
  );
}

function GuestOptionItem() {
  return (
    <div className="guestOptionItem">
      <span className="optionText">adult</span>

      <div className="optionCounter">
        <button className="optionCounterBtn">
          <HiMinus className="icon" />
        </button>

        <span>2</span>

        <button className="optionCounterBtn">
          <HiPlus className="icon" />
        </button>
      </div>
    </div>
  );
}
