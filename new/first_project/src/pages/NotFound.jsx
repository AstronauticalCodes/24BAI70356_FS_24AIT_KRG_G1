const NotFound = () => {
	return (
		<div
			style={{
				minHeight: "100vh",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				flexDirection: "column",
				fontFamily: "Arial, sans-serif",
				textAlign: "center",
			}}
		>
			<h1 style={{ fontSize: "72px", margin: 0 }}>404</h1>
			<p style={{ fontSize: "20px", marginTop: "10px" }}>Page Not Found</p>
		</div>
	);
};

export default NotFound;
