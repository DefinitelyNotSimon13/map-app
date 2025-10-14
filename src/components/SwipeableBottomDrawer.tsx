import { Global } from "@emotion/react";
import { Skeleton, styled, SwipeableDrawer, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useState } from "react";

const drawerBleeding = 56;

const Root = styled("div")(({ theme }) => ({
	height: "100%",
	backgroundColor: grey[100],
	...theme.applyStyles("dark", {
		backgroundColor: (theme.vars || theme).palette.background.default,
	}),
}));

const StyledBox = styled("div")(({ theme }) => ({
	backgroundColor: "#fff",
	...theme.applyStyles("dark", {
		backgroundColor: grey[800],
	}),
}));

const Puller = styled("div")(({ theme }) => ({
	width: 30,
	height: 6,
	backgroundColor: grey[300],
	borderRadius: 3,
	position: "absolute",
	top: 8,
	left: "calc(50% - 15px)",
	...theme.applyStyles("dark", {
		backgroundColor: grey[900],
	}),
}));

export default function SwipeableBottomDrawer({
	title,
	children,
}: {
	title: string;
	children: React.ReactElement;
}) {
	const [isOpen, setOpen] = useState(false);
	const toggleDrawer = (newOpen: boolean) => () => {
		setOpen(newOpen);
	};
	return (
		<Root>
			<Global
				styles={{
					".MuiDrawer-root > .MuiPaper-root": {
						height: `calc(50% - ${drawerBleeding}px)`,
						overflow: "visible",
					},
				}}
			/>
			<SwipeableDrawer
				anchor="bottom"
				open={isOpen}
				onOpen={toggleDrawer(true)}
				onClose={toggleDrawer(false)}
				swipeAreaWidth={drawerBleeding}
				disableSwipeToOpen={false}
				keepMounted
			>
				<StyledBox
					sx={{
						position: "absolute",
						top: -drawerBleeding,
						borderTopLeftRadius: 8,
						borderTopRightRadius: 8,
						visibility: "visible",
						right: 0,
						left: 0,
					}}
				>
					<Puller />
					<Typography sx={{ p: 2, color: "text.secondary" }}>
						{title}
					</Typography>
				</StyledBox>
				<StyledBox sx={{ px: 2, pb: 2, height: "100%", overflow: "auto" }}>
					{children}
				</StyledBox>
			</SwipeableDrawer>
		</Root>
	);
}
