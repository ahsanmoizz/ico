"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import MarkerPopup from "./MarkerPopup";

// Fix Leaflet's default icon missing issue in Next.js builds
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

interface AgentMarker {
  id: string;
  lat: number;
  lng: number;
  name: string;
  location: string;
  type: "individual" | "company";
  dailyBalance: number;
  avatarUrl?: string;
}

export default function MapClient() {
  const [mounted, setMounted] = useState(false);
  const [markers, setMarkers] = useState<AgentMarker[]>([
    // Mock data for initial layout visualization
    {
      id: "mock-1",
      lat: 51.505,
      lng: -0.09,
      name: "Alice Wonderland",
      location: "London, UK",
      type: "individual",
      dailyBalance: 125000,
    },
    {
      id: "mock-2",
      lat: 51.51,
      lng: -0.1,
      name: "Crypto Corp Ltd",
      location: "London, UK",
      type: "company",
      dailyBalance: 8500000,
    },
  ]);

  useEffect(() => {
    setMounted(true);
    // In production, we would fetch live coordinates here.
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <MapContainer
      center={[51.505, -0.09]}
      zoom={13}
      scrollWheelZoom={true}
      className="w-full h-full z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {markers.map((agent) => (
        <Marker key={agent.id} position={[agent.lat, agent.lng]}>
          <Popup className="custom-leaflet-popup">
            <MarkerPopup agent={agent} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
