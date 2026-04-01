import React from "react";

const Home = () => {
	return (
		<main style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
			<section style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
				<h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Welcome to First Project</h1>
				<p style={{ fontSize: "1.1rem", color: "#555", marginBottom: "2rem" }}>
					This is the home page of your React application.
				</p>
				<button
					style={{
						backgroundColor: "#2563eb",
						color: "#fff",
						border: "none",
						padding: "0.75rem 1.25rem",
						borderRadius: "8px",
						cursor: "pointer",
						fontSize: "1rem",
					}}
				>
					Get Started
				</button>
			</section>
		</main>
	);
};

export default Home;
