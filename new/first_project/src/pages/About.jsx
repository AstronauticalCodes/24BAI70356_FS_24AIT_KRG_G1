import React from "react";

const About = () => {
	return (
		<main style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
			<h1>About Us</h1>
			<p>
				Welcome to our project. This page gives a quick overview of who we are
				and what we do.
			</p>

			<section>
				<h2>Our Mission</h2>
				<p>
					We aim to build useful, simple, and user-friendly web experiences
					that solve real problems.
				</p>
			</section>

			<section>
				<h2>What We Focus On</h2>
				<ul>
					<li>Clean and maintainable code</li>
					<li>Responsive user interfaces</li>
					<li>Continuous learning and improvement</li>
				</ul>
			</section>
		</main>
	);
};

export default About;
