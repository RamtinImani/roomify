import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvent } from "react-leaflet";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import useGeoLocation from "../hooks/useGeoLocation";

export default function Map({ markersLocation = [] }) {
  const [mapCenter, setMapCenter] = useState([35.68, 51.38]);
  //! Access to search params including latitude & longitude
  const [searchParams, setSearchParams] = useSearchParams();
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  //! Get user location
  const { isLoading: isLoadingUserLocation, userLocation, getUserLocation } = useGeoLocation();

  //! Changing the map center based on the user's location
  useEffect(() => {
    if (userLocation?.latitude && userLocation?.longitude)
      setMapCenter([userLocation.latitude, userLocation.longitude]);
  }, [userLocation.latitude, userLocation.longitude]);

  //! Sync the map center with the hotel's latitude and longitude location.
  useEffect(() => {
    if (lat && lng) setMapCenter([lat, lng]);
  }, [lat, lng]);

  return (
    <div className="mapContainer">
      <MapContainer className="map" center={mapCenter} zoom={13} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Change the map center */}
        <ChangeMapCenter position={mapCenter} />
        {/* User location button */}
        <button onClick={getUserLocation} className="getLocation">
          {isLoadingUserLocation ? "Loading..." : "Use Your Location"}
        </button>
        {/* Map click detection */}
        <MapClickDetection />
        {/* Marking hotels on the map */}
        {markersLocation.map((location) => (
          <Marker key={location.id} position={[location.latitude, location.longitude]}>
            <Popup>{location.host_location}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

//! Change the map center
function ChangeMapCenter({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}

//! Navigate the user to the bookmarks page by clicking on the map
function MapClickDetection() {
  const navigate = useNavigate();
  useMapEvent({
    click: (event) => {
      navigate(`/bookmarks/add?lat=${event.latlng.lat}&lng=${event.latlng.lng}`);
    },
  });
  return null;
}
