import React from "react";

const Contact = () => {
	return (
		<main style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1rem" }}>
			<h1 style={{ marginBottom: "0.5rem" }}>Contact Us</h1>
			<p style={{ marginBottom: "1.5rem", color: "#555" }}>
				Have a question or feedback? Send us a message.
			</p>

			<section
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
					gap: "1.5rem",
				}}
			>
				<div
					style={{
						padding: "1rem",
						border: "1px solid #e5e7eb",
						borderRadius: "10px",
						background: "#fafafa",
					}}
				>
					<h2 style={{ marginTop: 0 }}>Contact Details</h2>
					<p>Email: support@example.com</p>
					<p>Phone: +91 98765 43210</p>
					<p>Address: Chennai, Tamil Nadu, India</p>
				</div>

				<form
					style={{
						padding: "1rem",
						border: "1px solid #e5e7eb",
						borderRadius: "10px",
						display: "grid",
						gap: "0.75rem",
					}}
				>
					<label htmlFor="name">Name</label>
					<input id="name" name="name" type="text" placeholder="Your name" required />

					<label htmlFor="email">Email</label>
					<input id="email" name="email" type="email" placeholder="you@example.com" required />

					<label htmlFor="message">Message</label>
					<textarea
						id="message"
						name="message"
						rows="5"
						placeholder="Write your message..."
						required
					/>

					<button
						type="submit"
						style={{
							marginTop: "0.5rem",
							padding: "0.6rem 1rem",
							border: "none",
							borderRadius: "6px",
							background: "#111827",
							color: "#fff",
							cursor: "pointer",
						}}
					>
						Send Message
					</button>
				</form>
			</section>
		</main>
	);
};

export default Contact;
