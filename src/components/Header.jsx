import { useRef, useState } from "react";
import { HiBookmark, HiCalendar, HiHome, HiMinus, HiPlus, HiSearch, HiUser } from "react-icons/hi";
import { MdLocationOn, MdLogout } from "react-icons/md";
import useOutsideClick from "../hooks/useOutsideClick";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import { createSearchParams, Link, useNavigate, useSearchParams } from "react-router";
import { useAuth } from "../contexts/AuthProvider";

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adult: 1,
    children: 0,
    room: 1,
  });

  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const navigate = useNavigate();

  //! Dropdown options handler
  const handleOptions = (optionName, operation) => {
    setOptions((prevOptions) => {
      return {
        ...prevOptions,
        [optionName]:
          operation === "inc" ? prevOptions[optionName] + 1 : prevOptions[optionName] - 1,
      };
    });
  };

  //! Hotel search button handler
  const handleSearch = () => {
    const encodedParams = createSearchParams({
      destination,
      date: JSON.stringify(date),
      options: JSON.stringify(options),
    });
    // Navigate and send search params to the destination address
    navigate({ pathname: "/hotels", search: encodedParams.toString() });
  };

  return (
    <header className="header">
      <div className="headerSearch">
        {/* Hotel bookmarks button */}
        <div className="headerSearchItem">
          <Link to="/">
            <button className="headerSearchBtn">
              <HiHome className="headerIcon" />
            </button>
          </Link>
        </div>
        {/* Search for hotels */}
        <div className="headerSearchItem">
          <MdLocationOn className="headerIcon locationIcon" />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            type="text"
            className="headerSearchInput"
            id="destination"
            name="destination"
            placeholder="Where to stay?"
          />
          <span className="separator"></span>
        </div>
        {/* Hotel date selector */}
        <div className="headerSearchItem">
          <HiCalendar className="headerIcon dateIcon" />
          <div onClick={() => setOpenDate(!openDate)} className="dateDropDown">
            {`${format(date[0].startDate, "MM/dd/yyyy")} To ${format(
              date[0].endDate,
              "MM/dd/yyyy"
            )}`}
          </div>

          {openDate && (
            <DateRange
              onChange={(item) => setDate([item.selection])}
              ranges={date}
              className="date"
              minDate={new Date()}
              moveRangeOnFirstSelection={true}
            />
          )}
          <span className="separator"></span>
        </div>
        {/* Hotel options */}
        <div className="headerSearchItem">
          <div id="optionDropDown" onClick={() => setOpenOptions(!openOptions)}>
            {options.adult} Adult(s) - {options.children} Children - {options.room} Room(s)
          </div>

          {openOptions && (
            <GuestOptionList
              options={options}
              handleOptions={handleOptions}
              setOpenOptions={setOpenOptions}
            />
          )}
          <span className="separator"></span>
        </div>
        {/* Hotel search button */}
        <div className="headerSearchItem">
          <button onClick={handleSearch} className="headerSearchBtn">
            <HiSearch className="headerIcon" />
          </button>
        </div>
        {/* Hotel bookmarks button */}
        <div className="headerSearchItem">
          <Link to="/bookmarks">
            <button className="headerSearchBtn">
              <HiBookmark className="headerIcon" />
            </button>
          </Link>
        </div>
        {/* User Profile button */}
        <div className="headerSearchItem">
          <UserAuthentication />
        </div>
      </div>
    </header>
  );
}

function GuestOptionList({ options, handleOptions, setOpenOptions }) {
  const optionsRef = useRef();
  useOutsideClick(optionsRef, "optionDropDown", () => setOpenOptions(false));
  return (
    <div className="guestOptions" ref={optionsRef}>
      <GuestOptionItem type="adult" options={options} minLimit={1} handleOptions={handleOptions} />
      <GuestOptionItem
        type="children"
        options={options}
        minLimit={0}
        handleOptions={handleOptions}
      />
      <GuestOptionItem type="room" options={options} minLimit={1} handleOptions={handleOptions} />
    </div>
  );
}

function GuestOptionItem({ type, options, minLimit, handleOptions }) {
  return (
    <div className="guestOptionItem">
      <span className="optionText">{type}</span>

      <div className="optionCounter">
        <button
          onClick={() => handleOptions(type, "dec")}
          className="optionCounterBtn"
          disabled={options[type] <= minLimit}
        >
          <HiMinus className="icon" />
        </button>

        <span>{options[type]}</span>

        <button onClick={() => handleOptions(type, "inc")} className="optionCounterBtn">
          <HiPlus className="icon" />
        </button>
      </div>
    </div>
  );
}

export function UserAuthentication() {
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogoutUser = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div>
      {isAuthenticated ? (
        <div className="userProfile">
          <span>{user.userName}</span>
          <button onClick={handleLogoutUser} className="headerSearchBtn">
            <MdLogout className="headerIcon" />
          </button>
        </div>
      ) : (
        <Link to="/login">
          <button className="headerSearchBtn">
            <HiUser className="headerIcon" />
          </button>
        </Link>
      )}
    </div>
  );
}
