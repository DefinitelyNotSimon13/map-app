import { useEffect, useState } from "react";
import PoiCard from "./PoiCard";
import SwipeableBottomDrawer from "./SwipeableBottomDrawer";
import { fetchAllNearbyPages, mapPagesToPois } from "../lib/wiki";
import type { LatLng } from "leaflet";

export type Poi = {
	pageid: number;
	title: string;
	description: string;
	thumbnailUrl?: string;
	latlng: LatLng;
};

export default function Pois({ location }: { location: LatLng | null }) {
	const [pois, setPois] = useState<Poi[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (!location) {
			setPois([]);
			return;
		}

		const ac = new AbortController();

		(async () => {
			try {
				setLoading(true);
				const pages = await fetchAllNearbyPages(location, {
					lang: "de",
					radius: 1000,
					limit: 500,
					signal: ac.signal,
				});
				setPois(mapPagesToPois(pages));
			} catch (e: any) {
				if (e.name !== "AbortError") {
					console.error("Failed to fetch POIs:", e);
				}
			} finally {
				setLoading(false);
			}
		})();

		return () => ac.abort();
	}, [location]);

	const title = loading
		? "Loading POIs…"
		: pois.length > 0
			? `${pois.length} POIs`
			: "No POIs found!";

	return (
		<SwipeableBottomDrawer title={title}>
			<div>
				{loading && pois.length === 0 ? (
					<p className="text-center text-sm text-gray-500 py-2">Loading...</p>
				) : (
					pois.map((poi) => <PoiCard key={poi.pageid} poi={poi} />)
				)}
			</div>
		</SwipeableBottomDrawer>
	);
}
