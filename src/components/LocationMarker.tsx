import { useContext, useEffect, useState } from "react";
import { Marker, Popup, useMapEvents } from "react-leaflet";
import { LocationContext } from "../Context";

export default function LocationMarker() {
	const {
		currentLocation,
		targetLocation,
		setCurrentLocation,
		setTargetLocation,
	} = useContext(LocationContext);
	const [_, setPosition] = useState(null);

	/* tslint:disable */
	const map = useMapEvents({
		click(e: any) {
			console.log(e.latlng);
			setTargetLocation(e.latlng);
			map.panTo(e.latlng);
		},
		locationfound(e: any) {
			setCurrentLocation(e.latlng);
			setPosition(e.latlng);
			map.setView(e.latlng, map.getZoom());
		},
	});
	/* tslint:enable */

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
