import { useState } from 'react'
import './styles.css'

const services = [
	{
		title: 'Hardwood Flooring',
		text: 'Expert installation and refinishing for timeless warmth and durability.',
	},
	{
		title: 'Laminate & Vinyl',
		text: 'Style-forward, low-maintenance flooring designed for busy homes.',
	},
	{
		title: 'Tile & Stone',
		text: 'Precision workmanship for kitchens, baths, entryways, and more.',
	},
	{
		title: 'Carpet Installation',
		text: 'Comfortable, inviting spaces with professional carpet replacement.',
	},
	{
		title: 'Residential Projects',
		text: 'Thoughtful flooring plans tailored to your rooms, schedule, and budget.',
	},
	{
		title: 'Commercial Flooring',
		text: 'Durable solutions built for offices, retail spaces, and workplaces.',
	},
]

function App() {
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<>
			<header className="nav">
				<a
					href="#top"
					aria-label="F16 Media home"
				>
					<img
						className="nav-logo"
						src="/f16-logo.svg"
						alt="F16 Media"
					/>
				</a>
				<button
					className="menu"
					aria-label="Toggle navigation"
					aria-expanded={menuOpen}
					onClick={() => setMenuOpen(!menuOpen)}
				>
					☰
				</button>
				<nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
					<a
						href="#services"
						onClick={() => setMenuOpen(false)}
					>
						Services
					</a>
					<a
						href="#why"
						onClick={() => setMenuOpen(false)}
					>
						Why Choose Us
					</a>
					<a
						href="#package"
						onClick={() => setMenuOpen(false)}
					>
						Template
					</a>
					<a
						className="nav-call"
						href="https://calendly.com/f16mediallc/strategycall"
						target="_blank"
						rel="noreferrer"
					>
						Book a Call
					</a>
				</nav>
			</header>

			<main id="top">
				<section className="hero">
					<div className="hero-copy">
						<div className="eyebrow">Beautiful floors. Built to last.</div>
						<h1>
							Flooring that <span>transforms</span> your space.
						</h1>
						<p>
							From hardwood and tile to carpet and vinyl, we bring careful
							installation, quality materials, and clear communication to every
							project.
						</p>
						<div className="actions">
							<a
								className="btn btn-primary"
								href="https://calendly.com/f16mediallc/strategycall"
								target="_blank"
								rel="noreferrer"
							>
								Book a Strategy Call
							</a>
							<a className="btn btn-secondary" href="tel:+18707704057">
								Call (870) 770-4057
							</a>
						</div>
					</div>
				</section>

				<section
					className="trust-strip"
					aria-label="Project benefits"
				>
					<div>
						<strong>Quality Materials</strong>
						<span>Selected for lasting performance</span>
					</div>
					<div>
						<strong>Careful Installation</strong>
						<span>Detail at every step</span>
					</div>
					<div>
						<strong>Clear Communication</strong>
						<span>From first call to final walkthrough</span>
					</div>
				</section>

				<section
					className="section services"
					id="services"
				>
					<div className="section-head">
						<div className="eyebrow">Our flooring services</div>
						<h2>Made for every room</h2>
						<p>
							Whether you’re refreshing a single room or planning a full
							commercial project, we have a flooring solution for your vision.
						</p>
					</div>
					<div className="service-grid">
						{services.map((service) => (
							<article
								className="service-card"
								key={service.title}
							>
								<div
									className="service-photo"
									role="img"
									aria-label={service.title}
								></div>
								<h3>{service.title}</h3>
								<p>{service.text}</p>
							</article>
						))}
					</div>
				</section>

				<section
					className="section why"
					id="why"
				>
					<div
						className="why-image"
						role="img"
						aria-label="Sunlit hardwood living room"
					></div>
					<div>
						<div className="eyebrow">Why choose us</div>
						<h2>Great floors start with great planning.</h2>
						<p>
							We focus on quality materials, careful installation, and clear
							communication from the first call to the final walkthrough. Every
							project is planned around your space, timeline, and budget.
						</p>
						<div className="checks">
							<div className="check">Residential & commercial expertise</div>
							<div className="check">Material options for every style</div>
							<div className="check">Reliable, detail-focused crews</div>
						</div>
					</div>
				</section>

				<section
					className="poster"
					id="package"
				>
					<div className="poster-copy">
						<div className="eyebrow" style={{ color: '#84CC16' }}>
							F16 Media website template
						</div>
						<h2>Take Off Your Flooring Business Like an F16.</h2>
						<a
							className="btn btn-primary"
							href="https://calendly.com/f16mediallc/strategycall"
							target="_blank"
							rel="noreferrer"
						>
							Book a Strategy Call
						</a>
					</div>
				</section>
			</main>

			<footer className="footer">
				<div>
					<img
						className="footer-logo"
						src="/f16-logo.svg"
						alt="F16 Media"
					/>
					<p>Taking Off Your Business Like an F16.</p>
				</div>
				<div>
					<h3>Visit</h3>
					<p>
						<a href="#services">Flooring Services</a>
					</p>
					<p>
						<a href="#why">Why Choose Us</a>
					</p>
				</div>
				<div>
					<h3>Get Started</h3>
					<p>
						<a href="tel:+18707704057">(870) 770-4057</a>
					</p>
					<p>
						<a
							href="https://calendly.com/f16mediallc/strategycall"
							target="_blank"
							rel="noreferrer"
						>
							Strategy call
						</a>
					</p>
				</div>
			</footer>
			<div className="footer-bottom">
				© 2026 F16 Media. All rights reserved.
			</div>
		</>
	)
}

export default App
