import {
	Card,
	CardActions,
	CardContent,
	CardHeader,
	Link,
	Typography,
} from "@mui/material";
import type { Poi } from "./Pois";
import { Circle, Marker, Popup } from "react-leaflet";

export default function PoiCard({ poi }: { poi: Poi }) {
	return (
		<>
			<Circle center={poi.latlng} radius={50}>
				<Popup>{poi.title}</Popup>
			</Circle>

			<Card variant="elevation" className="m-3">
				<CardHeader title={poi.title} />
				<CardContent>
					<div className="flex gap-3">
						{poi.thumbnailUrl === undefined ? (
							<p></p>
						) : (
							<img height="50" src={poi.thumbnailUrl} alt={`${poi.title}`} />
						)}
						<Typography variant="body2" component="div">
							{poi.description}
						</Typography>
					</div>
					<CardActions>
						<Link
							underline="none"
							href={`https://de.wikipedia.org/w/index.php?curid=${poi.pageid}`}
							target="_blank"
							rel="noreferrer"
						>
							Learn More
						</Link>
					</CardActions>
				</CardContent>
			</Card>
		</>
	);
}
