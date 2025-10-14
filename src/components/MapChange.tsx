import { MapContainer, TileLayer } from "react-leaflet";
import RoutingMachine from "./RoutingMachine";
import { useContext, type ReactElement } from "react";
import { LocationContext } from "../Context";

export default function MapChange({ children }: { children: ReactElement[] }) {
	const { currentLocation, targetLocation } = useContext(LocationContext);

	return (
		<MapContainer
			className="full-height-map h-full border"
			center={[51.505, -0.09]}
			zoom={13}
			scrollWheelZoom={true}
		>
			<TileLayer
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
				url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>
			{children}
			<RoutingMachine
				waypoints={[currentLocation, targetLocation].filter(
					(loc): loc is L.LatLng => loc !== null,
				)}
			/>
		</MapContainer>
	);
}
