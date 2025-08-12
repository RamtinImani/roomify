import { useState } from "react";

//! Get user location(latitude,longitude)
export default function useGeoLocation() {
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState({});
  const [error, setError] = useState(null);

  function getUserLocation() {
    if (!navigator.geolocation) return setError("Geolocation is not supported by your browser.");

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLoading(false);
      },
      (error) => {
        setError(error.message);
        setIsLoading(false);
      }
    );
  }

  return { isLoading, userLocation, error, getUserLocation };
}
