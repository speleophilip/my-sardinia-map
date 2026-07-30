"use client";

import { useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";

export default function LocationControl() {
  const map = useMap();

  useEffect(() => {
    const control = L.control({ position: "topleft" });

    control.onAdd = () => {
      const button = L.DomUtil.create("button");

      button.innerHTML = "📍";
      button.title = "La mia posizione";

      button.style.background = "white";
      button.style.width = "36px";
      button.style.height = "36px";
      button.style.border = "2px solid #ccc";
      button.style.borderRadius = "4px";
      button.style.cursor = "pointer";
      button.style.fontSize = "20px";

      L.DomEvent.disableClickPropagation(button);

      button.onclick = () => {
        map.locate({
          setView: true,
          maxZoom: 15,
        });
      };

      return button;
    };

    control.addTo(map);

    const onLocationFound = (e: L.LocationEvent) => {
      L.circleMarker(e.latlng, {
        radius: 8,
      }).addTo(map);
    };

    const onLocationError = () => {
      alert("Impossibile ottenere la posizione.");
    };

    map.on("locationfound", onLocationFound);
    map.on("locationerror", onLocationError);

    return () => {
      map.off("locationfound", onLocationFound);
      map.off("locationerror", onLocationError);
      control.remove();
    };
  }, [map]);

  return null;
}