import { createContext } from "react";
import type { LatLng } from "leaflet";

type _LocationContext = {
	currentLocation: LatLng | null;
	targetLocation: LatLng | null;
	setCurrentLocation: (_: LatLng) => void;
	setTargetLocation: (_: LatLng) => void;
};

export const LocationContext = createContext<_LocationContext>({
	currentLocation: null,
	targetLocation: null,
	setCurrentLocation: () => { },
	setTargetLocation: () => { },
});
