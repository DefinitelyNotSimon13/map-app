import { Suspense, useContext, useEffect, useState } from "react";
import LocationMarker from "./components/LocationMarker";
import MapChange from "./components/MapChange";
import Pois from "./components/Pois";
import TopBar from "./components/TopBar";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { LocationContext } from "./Context";
import type { LatLng } from "leaflet";

function App() {
	const [currentLocation, setCurrentLocation] = useState<LatLng | null>(null);
	const [targetLocation, setTargetLocation] = useState<LatLng | null>(null);

	const context = {
		currentLocation,
		targetLocation,
		setCurrentLocation,
		setTargetLocation,
	};

	return (
		<>
			<LocationContext value={context}>
				<div className="h-screen w-screen flex flex-col">
					<TopBar />
					<MapChange>
						<LocationMarker />
						<Pois location={targetLocation ?? currentLocation} />
					</MapChange>
				</div>
			</LocationContext>
		</>
	);
}

export default App;
