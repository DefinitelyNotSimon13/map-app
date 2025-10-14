import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import ReloadPrompt from "./pwa/ReloadPrompt.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
		<ReloadPrompt />
	</StrictMode>,
);
