import React from "react";
import { Link, useParams } from "react-router-dom";

const jobs = [
	{
		id: "1",
		title: "Frontend Developer",
		company: "TechNova Solutions",
		location: "Bengaluru, India",
		type: "Full-time",
		salary: "₹8 - ₹12 LPA",
		postedOn: "2 days ago",
		description:
			"We are looking for a Frontend Developer to build responsive web interfaces using React and modern JavaScript.",
		responsibilities: [
			"Build reusable UI components",
			"Integrate REST APIs",
			"Collaborate with designers and backend engineers",
			"Optimize performance and accessibility",
		],
		requirements: [
			"2+ years experience with React",
			"Strong JavaScript, HTML, and CSS",
			"Experience with Git and version control",
			"Good communication skills",
		],
	},
	{
		id: "2",
		title: "Backend Engineer",
		company: "CloudEdge Labs",
		location: "Hyderabad, India",
		type: "Full-time",
		salary: "₹10 - ₹15 LPA",
		postedOn: "5 days ago",
		description:
			"Join our backend team to design scalable APIs and services for high-traffic applications.",
		responsibilities: [
			"Develop and maintain Node.js services",
			"Design database schemas",
			"Write clean and tested code",
			"Monitor and improve API performance",
		],
		requirements: [
			"3+ years backend development experience",
			"Node.js and Express proficiency",
			"SQL/NoSQL database knowledge",
			"Understanding of system design basics",
		],
	},
];

const sectionStyle = {
	marginBottom: "1.5rem",
};

function JobsDetails() {
	const { id } = useParams();
	const job = jobs.find((item) => item.id === id) || jobs[0];

	if (!job) {
		return (
			<div style={{ padding: "2rem" }}>
				<h2>Job not found</h2>
				<Link to="/jobs">Back to Jobs</Link>
			</div>
		);
	}

	return (
		<div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1rem" }}>
			<Link to="/jobs" style={{ textDecoration: "none" }}>
				← Back to Jobs
			</Link>

			<header style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
				<h1 style={{ margin: 0 }}>{job.title}</h1>
				<p style={{ margin: "0.5rem 0", color: "#555" }}>
					{job.company} • {job.location}
				</p>
				<p style={{ margin: 0, color: "#666" }}>
					{job.type} | {job.salary} | Posted {job.postedOn}
				</p>
			</header>

			<section style={sectionStyle}>
				<h3>Job Description</h3>
				<p>{job.description}</p>
			</section>

			<section style={sectionStyle}>
				<h3>Responsibilities</h3>
				<ul>
					{job.responsibilities.map((item, index) => (
						<li key={index}>{item}</li>
					))}
				</ul>
			</section>

			<section style={sectionStyle}>
				<h3>Requirements</h3>
				<ul>
					{job.requirements.map((item, index) => (
						<li key={index}>{item}</li>
					))}
				</ul>
			</section>

			<button
				type="button"
				style={{
					background: "#2563eb",
					color: "#fff",
					border: "none",
					borderRadius: "8px",
					padding: "0.75rem 1.25rem",
					cursor: "pointer",
				}}
			>
				Apply Now
			</button>
		</div>
	);
}

export default JobsDetails;
