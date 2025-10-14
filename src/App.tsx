import { useState } from "react";
import LocationMarker from "./components/LocationMarker";
import MapChange from "./components/MapChange";
import Pois from "./components/Pois";
import TopBar from "./components/TopBar";
import { LocationContext } from "./Context";
import type { LatLng } from "leaflet";

import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import L from "leaflet";
import PWABadge from "./pwa/PWABadge";

let DefaultIcon = L.icon({
	iconUrl: icon,
	shadowUrl: iconShadow,
});

L.Marker.prototype.options.icon = DefaultIcon;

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
			<PWABadge />
		</>
	);
}

export default App;
