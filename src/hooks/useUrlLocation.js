import { useSearchParams } from "react-router";

export default function useUrlLocation() {
  //! Access to search params including latitude & longitude
  const [searchParams, setSearchParams] = useSearchParams();
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  return [lat, lng];
}
