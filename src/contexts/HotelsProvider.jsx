import { createContext, useContext, useState } from "react";
import { useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";
import axios from "axios";
import toast from "react-hot-toast";

const hotelsContext = createContext();
const BASE_URL = "http://localhost:5000";

export default function HotelsProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const destination = searchParams.get("destination");
  const room = JSON.parse(searchParams.get("options"))?.room;
  const [currentHotel, setCurrentHotel] = useState({});
  const [isLoadingCurrentHotel, setIsLoadingCurrentHotel] = useState(false);

  //! fetch & filter hotels data based on query params
  const { data: hotels, isLoading: isLoadingHotels } = useFetch(
    `${BASE_URL}/hotels`,
    `q=${destination || ""}&accommodates_gte=${room || 1}`
  );

  //! Fetch single hotel data based on parameter ID
  async function getCurrentHotel(id) {
    try {
      setIsLoadingCurrentHotel(true);
      const { data } = await axios.get(`${BASE_URL}/hotels/${id}`);
      setCurrentHotel(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoadingCurrentHotel(false);
    }
  }

  return (
    <hotelsContext.Provider
      value={{ hotels, isLoadingHotels, getCurrentHotel, currentHotel, isLoadingCurrentHotel }}
    >
      {children}
    </hotelsContext.Provider>
  );
}

//! Custom hook for hotels Context
export function useHotels() {
  return useContext(hotelsContext);
}
