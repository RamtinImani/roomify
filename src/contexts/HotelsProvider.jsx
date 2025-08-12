import { createContext, useContext } from "react";
import { useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";

const BASE_URL = "http://localhost:5000";
const hotelsContext = createContext();

export default function HotelsProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const destination = searchParams.get("destination");
  const room = JSON.parse(searchParams.get("options"))?.room;

  //! fetch & filter hotels data based on query params
  const { data: hotels, isLoading } = useFetch(
    `${BASE_URL}/hotels`,
    `q=${destination || ""}&accommodates_gte=${room || 1}`
  );

  return <hotelsContext.Provider value={{ hotels, isLoading }}>{children}</hotelsContext.Provider>;
}

//! Custom hook for hotels Context
export function useHotels() {
  return useContext(hotelsContext);
}
