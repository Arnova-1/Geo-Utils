import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css';
import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";
import GeomanToolbar from "../toolbar/GeomanToolbar.tsx";
import * as React from "react";
import type {Shape} from "../types/item.ts";
import * as L from "leaflet";

function Map({ setShapes, mapRef } : {
    setShapes: React.Dispatch<React.SetStateAction<Shape[]>>,
    mapRef: React.RefObject<L.Map | null>
}) {
    return (
        <MapContainer className="h-screen" center={[-6.175, 106.8266]} zoom={13}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">
                    OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <GeomanToolbar setShapes={setShapes} mapRef={mapRef} />
        </MapContainer>
    )
}

export default Map;