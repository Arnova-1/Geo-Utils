import * as L from 'leaflet';
import {useMap} from "react-leaflet";
import {useEffect} from "react";
import * as React from "react";
import type {Shape} from "../types/item.ts";
import {LatLng} from "leaflet";

function GeomanToolbar({ setShapes, mapRef } : {
        setShapes: React.Dispatch<React.SetStateAction<Shape[]>>,
        mapRef: React.RefObject<L.Map | null>
    }){
    const map = useMap();

    useEffect(() => {
        mapRef.current = map;

        map.pm.addControls({
            position: "topright",
            drawCircleMarker: false,
            drawCircle: false,
        });

        const handleCreate: L.PM.CreateEventHandler = (event) => {
            const getLatLng = (event: L.PM.BaseEventPayload) => {
                switch (event.shape) {
                    case "Polygon":
                        const polygon = (event.layer as L.Polygon).getLatLngs() as LatLng[][];
                        return polygon[0];
                    case "Line":
                        return (event.layer as L.Polyline).getLatLngs() as LatLng[];
                    case "Marker":
                        return (event.layer as L.Marker).getLatLng();
                    case "Rectangle":
                        const rect = (event.layer as L.Rectangle).getLatLngs() as LatLng[][];
                        return rect[0];
                }
            }

            const rawLatLng = getLatLng(event);

            if (!rawLatLng) return;

            const normalizedLatLng: L.LatLng[] = Array.isArray(rawLatLng)
                ? rawLatLng
                : [rawLatLng];

            setShapes(prev => [...prev, {
                    id: crypto.randomUUID(),
                    name: `${event.shape}-${prev.length + 1}`,
                    layer: event.layer,
                    latlng: normalizedLatLng,
                }]);
        }

        map.on('pm:create', handleCreate);

        map.on('pm:remove', (e) => {
            setShapes(prev => prev.filter(shape => shape.layer != e.layer))
        })

        return () => {
            map.off('pm:create', handleCreate);
            map.pm.removeControls();
        };
    }, [map])

    return null;
}

export default GeomanToolbar;