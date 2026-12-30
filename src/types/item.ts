import * as L from 'leaflet';

export interface Shape {
    id: string,
    name: string,
    layer: L.Layer,
    latlng: L.LatLng[],
}