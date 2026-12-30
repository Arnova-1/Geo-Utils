import './App.css'
import Map from "./map/Map.tsx";
import CoordinatePanel from "./sidebar/CoordinatePanel.tsx";
import {useRef, useState} from "react";
import type {Shape} from "./types/item.ts";
import * as L from "leaflet";

function App() {
    const [shapes, setShapes] = useState<Shape[]>([]);

    const mapRef = useRef<L.Map | null>(null);

    const handleDelete = (id: string) => {
        setShapes(prev => {
            const shape = prev.find(s => s.id === id);

            if (shape) {
                shape.layer.remove();
            }

            return prev.filter(shape => shape.id !== id)
        })
    }

    const handleZoom = (id: string) => {
        const shape = shapes.find(s => s.id === id);

        if (shape) {
            if (shape.name.includes("Marker")) {
                mapRef.current?.flyTo((shape.layer as L.Marker).getLatLng())
            }
            mapRef.current?.flyToBounds((shape.layer as L.Polygon).getBounds());
        }
    }

    return (
        <div className="flex min-h-screen">
            <main className="flex-1 min-w-0">
                <Map setShapes={setShapes} mapRef={mapRef} />
            </main>
            <aside className="w-64 shrink-0 overflow-y-auto h-screen">
                <CoordinatePanel shapes={shapes} onDelete={handleDelete} onZoom={handleZoom} />
            </aside>
        </div>
    )
}

export default App