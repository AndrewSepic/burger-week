import { useRef, useEffect } from "react";
import mapboxgl from "mapbox-gl";

import "mapbox-gl/dist/mapbox-gl.css";
import "./App.css";

import burgergeojson from "./assets/output.json";
import logo from "./images/burger-week-logo-2025-500.png";
import icon from "./images/burger.png";

const INITIAL_CENTER = {
  lng: -72.75658,
  lat: 44.08486,
};

// const INITIAL_ZOOM = 7.4;

function App() {
  const mapRef = useRef();
  const mapContainerRef = useRef();

  const handleButtonClick = () => {
    mapRef.current.fitBounds(
      [
        [-73.39371, 43.25775],
        [-71.49898, 45.03464],
      ],
      {
        padding: { top: 10, bottom: 25, left: 155, right: 5 },
      }
    );
  };

  useEffect(() => {
    mapboxgl.accessToken =
      "pk.eyJ1IjoiYW5kcmV3c2VwaWMxIiwiYSI6ImNsbzV0NzQwNTAzYjQyd3MwbHVjaXR1cWUifQ.1Puj3xOeBUWw0cITO38elg";
    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      center: [INITIAL_CENTER.lng, INITIAL_CENTER.lat],
      zoom: 3,
    }).fitBounds(
      [
        [-73.39371, 43.25775],
        [-71.49898, 45.03464],
      ],
      {
        padding: { top: 10, bottom: 25, left: 155, right: 5 },
      }
    );

    mapRef.current.on("style.load", () => {
      mapRef.current.setConfigProperty("basemap", "lightPreset", "night");
      mapRef.current.setConfigProperty("basemap", "theme", "monochrome");
    });

    // Add markers to the map
    const geojson = burgergeojson;

    for (const feature of geojson) {
      // Create a DOM element for each marker
      const el = document.createElement("div");
      el.className = "marker";

      // Create the popup
      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<div class="flex"><img src=${icon} alt="burger" /><h3>${feature.properties.name}</h3></div>
          <p><span class="bold">Burgers: </span>${feature.properties.menu}</p>
          <p class="address">${feature.properties.address}</p>
          <p><a href="${feature.properties.link}" target="_blank">More Info</a></p>`
      );

      // Add markers to the map
      const marker = new mapboxgl.Marker(el)
        .setLngLat(feature.geometry.coordinates)
        .setPopup(popup)
        .addTo(mapRef.current);

      // Add click event to the marker
      el.addEventListener("click", () => {
        marker.togglePopup(); // Toggle popup open or closed
      });
    }

    return () => {
      mapRef.current.remove();
    };
  }, []);

  return (
    <>
      <div className="sidebar">
        <img src={logo} alt="Burger Week logo" />
        <button className="reset-button" onClick={handleButtonClick}>
          Reset Map
        </button>
      </div>

      <div className="bottombar"></div>
      <div id="map-container" ref={mapContainerRef} />
    </>
  );
}

export default App;
