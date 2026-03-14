import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

type HeatmapPoint = {
  lat: number;
  lng: number;
  intensity: number;
};

type HeatmapProps = {
  points: HeatmapPoint[];
};

const Heatmap = ({ points }: HeatmapProps) => {
  return (
    <div className="h-80 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <MapContainer center={[40.4098, 49.8672]} zoom={17} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((point, index) => (
          <CircleMarker
            key={`${point.lat}-${point.lng}-${index}`}
            center={[point.lat, point.lng]}
            radius={18 * point.intensity}
            pathOptions={{ color: "#2b7fff", fillColor: "#2b7fff", fillOpacity: 0.4 }}
          >
            <Popup>Yoğunluk: {Math.round(point.intensity * 100)}%</Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Heatmap;
