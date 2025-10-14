import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

type Props = {
	waypoints: L.LatLng[];
	draggable?: boolean;
	showAlternatives?: boolean;
	lineOptions?: L.Routing.LineOptions;
	serviceUrl?: string;
};

export default function RoutingMachine({
	waypoints,
	draggable = true,
	showAlternatives = false,
	lineOptions,
	serviceUrl = "https://router.project-osrm.org/route/v1",
}: Props) {
	const map = useMap();
	const controlRef = useRef<L.Routing.Control | null>(null);

	useEffect(() => {
		if (!map) return;

		if (!controlRef.current) {
			controlRef.current = L.Routing.control({
				show: false,
				waypoints: waypoints.map((w) => L.latLng(w)),
				routeWhileDragging: true,
				addWaypoints: draggable,
				showAlternatives,
				lineOptions,
				router: L.Routing.osrmv1({ serviceUrl }),
			}).addTo(map);
		} else {
			controlRef.current.setWaypoints(waypoints.map((w) => L.latLng(w)));
		}

		return () => {
			if (controlRef.current) {
				map.removeControl(controlRef.current);
				controlRef.current = null;
			}
		};
	}, [map, waypoints, draggable, showAlternatives, lineOptions, serviceUrl]);

	return null;
}
