import { useContext, useEffect, useState } from "react";
import { Marker, Popup, useMapEvent } from "react-leaflet";
import { LocationContext } from "../Context";

export default function LocationMarker() {
	const {
		currentLocation,
		targetLocation,
		setCurrentLocation,
		setTargetLocation,
	} = useContext(LocationContext);
	const [position, setPosition] = useState(null);

	const map = useMapEvent({
		click(e) {
			console.log(e.latlng);
			setTargetLocation(e.latlng);
			map.panTo(e.latlng);
		},
		locationfound(e) {
			setCurrentLocation(e.latlng);
			setPosition(e.latlng);
			map.setView(e.latlng, map.getZoom());
		},
	});

	useEffect(() => {
		map.locate();
	}, [map]);

	return (
		<div>
			{currentLocation === null ? null : (
				<Marker position={currentLocation}>
					<Popup>You are here!</Popup>
				</Marker>
			)}
			{targetLocation === null ? null : (
				<Marker position={targetLocation}>
					<Popup>You are here!</Popup>
				</Marker>
			)}
		</div>
	);
}
