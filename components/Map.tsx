"use client";

import { MapContainer, TileLayer, LayersControl, ScaleControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import LocationControl from "./LocationControl";

const { BaseLayer } = LayersControl;

export default function Map() {
  return (
    <MapContainer
      center={[40.1209, 9.0129]}
      zoom={8}
      style={{ height: "80vh", width: "100%" }}
    >
      <ScaleControl position="bottomleft" />
      <LocationControl />

      <LayersControl position="topright">
        <BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>

        <BaseLayer name="OpenTopoMap">
          <TileLayer
            attribution='&copy; OpenTopoMap contributors'
            url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>
      </LayersControl>
    </MapContainer>
  );
}