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
      <nav className="navbar">
        {/* Home page button */}
        <div className="navbar__item">
          <Link to="/">
            <button className="navbar__btn">
              <HiHome className="navbar__icon" />
            </button>
          </Link>
        </div>
        {/* Search for hotels */}
        <div className="navbar__item">
          <MdLocationOn className="navbar__icon navbar__location--icon" />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            type="text"
            className="navbar__search"
            id="destination"
            name="destination"
            placeholder="Where to stay?"
          />
          <span className="navbar__separator"></span>
        </div>
        {/* Hotel date selector */}
        <div className="navbar__item">
          <HiCalendar className="navbar__icon navbar__date--icon" />
          <div onClick={() => setOpenDate(!openDate)} className="navbar__date--dropdown">
            {`${format(date[0].startDate, "MM/dd/yyyy")} To ${format(
              date[0].endDate,
              "MM/dd/yyyy"
            )}`}
          </div>

          {openDate && (
            <DateRange
              onChange={(item) => setDate([item.selection])}
              ranges={date}
              className="navbar__date"
              minDate={new Date()}
              moveRangeOnFirstSelection={true}
            />
          )}
          <span className="navbar__separator"></span>
        </div>
        {/* Hotel options */}
        <div className="navbar__item">
          <div id="options-dropdown" onClick={() => setOpenOptions(!openOptions)}>
            {options.adult} Adult(s) - {options.children} Children - {options.room} Room(s)
          </div>

          {openOptions && (
            <GuestOptionList
              options={options}
              handleOptions={handleOptions}
              setOpenOptions={setOpenOptions}
            />
          )}
          <span className="navbar__separator"></span>
        </div>
        {/* Hotel search button */}
        <div className="navbar__item">
          <button onClick={handleSearch} className="navbar__btn">
            <HiSearch className="navbar__icon" />
          </button>
        </div>
        {/* Hotel bookmarks button */}
        <div className="navbar__item">
          <Link to="/bookmarks">
            <button className="navbar__btn">
              <HiBookmark className="navbar__icon" />
            </button>
          </Link>
        </div>
        {/* User Profile button */}
        <div className="navbar__item">
          <UserAuthentication />
        </div>
      </nav>
    </header>
  );
}

function GuestOptionList({ options, handleOptions, setOpenOptions }) {
  const optionsRef = useRef();
  useOutsideClick(optionsRef, "options-dropdown", () => setOpenOptions(false));
  return (
    <div className="guest-options" ref={optionsRef}>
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
    <div className="guest-options__item">
      <span className="guest-options__type">{type}</span>

      <div className="guest-options__counter">
        <button
          onClick={() => handleOptions(type, "dec")}
          className="guest-options__counter--btn"
          disabled={options[type] <= minLimit}
        >
          <HiMinus />
        </button>

        <span>{options[type]}</span>

        <button onClick={() => handleOptions(type, "inc")} className="guest-options__counter--btn">
          <HiPlus />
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
        <div className="navbar__user-profile">
          <span>{user.userName}</span>
          <button onClick={handleLogoutUser} className="navbar__btn">
            <MdLogout className="navbar__icon" />
          </button>
        </div>
      ) : (
        <Link to="/login">
          <button className="navbar__btn">
            <HiUser className="navbar__icon" />
          </button>
        </Link>
      )}
    </div>
  );
}
