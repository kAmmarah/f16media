import { useState } from 'react'
import './styles.css'
import './content.css'
import './preview.css'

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

const templates = [
	{
		title: 'The Person Who Wants to Take Calls',
		label: 'Recommended',
		description:
			'A clean, elegant layout focused on turning visitors into booked calls, with trust signals and booking buttons throughout.',
		style: 'calls',
	},
	{
		title: 'The Flooring Showroom',
		label: 'Gallery focused',
		description:
			'A visual product gallery for hardwood, tile, laminate, and carpet samples, organized to make browsing easy.',
		style: 'showroom',
	},
	{
		title: 'The Installation Pro',
		label: 'Portfolio focused',
		description:
			'A bold project portfolio that brings before-and-after work forward, with service areas and quote requests close by.',
		style: 'pro',
	},
]

const businessServices = [
	{
		title: 'Website development',
		text: 'Custom websites for flooring businesses, with tailored templates, motion, and booking features.',
	},
	{
		title: 'Website fixes',
		text: 'Find and address website bugs, slow loading, and traffic issues on your existing site.',
	},
	{
		title: 'Online business growth',
		text: 'Improve search visibility, lead capture, and booking support to help bring in more customers.',
	},
]

function App() {
	const [menuOpen, setMenuOpen] = useState(false)
	const [selectedTemplate, setSelectedTemplate] = useState(null)

	return (
		<>
			<header className="nav">
				<a
					href="#top"
					aria-label="F16 Media home"
				>
					<img
						className="nav-logo"
						src="/F16media.jpg"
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
						href="#templates"
						onClick={() => setMenuOpen(false)}
					>
						Templates
					</a>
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
						Why F16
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
						<div className="eyebrow">F16 Media · Flooring websites</div>
						<h1>
							Take off your flooring business <span>like an F16.</span>
						</h1>
						<p>
							Meet a flooring website template built to show off your services,
							build trust, and make it simple for customers to book a consultation.
						</p>
						<div className="actions">
							<a
								className="btn btn-primary"
								href="https://calendly.com/f16mediallc/strategycall"
								target="_blank"
								rel="noreferrer"
							>
								Explore the templates
							</a>
							<a className="btn btn-secondary" href="tel:+18707704057">
								Call (870) 770-4057
							</a>
						</div>
					</div>
				</section>

				<section className="template-section" id="templates">
					<div className="section-head">
						<div className="eyebrow">Choose your takeoff</div>
						<h2>Our website templates</h2>
						<p>
							Each template has a full preview, so you can choose the design that
							fits your flooring business.
						</p>
					</div>
					<div className="template-grid">
						{templates.map((template, index) => (
							<article
								className={`template-card template-${template.style}`}
								key={template.title}
							>
								<div className="template-preview" aria-hidden="true">
									<div className="preview-browser">
										<span></span><span></span><span></span>
									</div>
									<div className="preview-site">
										<div className="preview-nav"><b>FLOOR / FORM</b><i>MENU</i></div>
										<div className="preview-photo">
											<div className="preview-copy">
												<small>{index === 0 ? 'FLOORING, CONSIDERED.' : index === 1 ? 'FIND YOUR FINISH.' : 'CRAFT IN EVERY STEP.'}</small>
												<strong>{index === 0 ? 'A better floor starts here.' : index === 1 ? 'Materials made to live in.' : 'Work worth walking on.'}</strong>
												<span>{index === 1 ? 'VIEW THE COLLECTION' : index === 2 ? 'SEE RECENT PROJECTS' : 'BOOK A CALL  ↗'}</span>
											</div>
										</div>
										<div className="preview-lines"><span></span><span></span><span></span></div>
									</div>
								</div>
								<div className="template-info">
									<div className="template-label">{template.label}</div>
									<h3>{template.title}</h3>
									<p>{template.description}</p>
									<div className="template-actions">
										<button type="button" onClick={() => setSelectedTemplate(template)}>
											View full preview
										</button>
										<a href="https://calendly.com/f16mediallc/strategycall" target="_blank" rel="noreferrer">
											Discuss design <span aria-hidden="true">↗</span>
										</a>
									</div>
								</div>
							</article>
						))}
					</div>
				</section>

				<section
					className="trust-strip"
					aria-label="Project benefits"
				>
					<div>
						<strong>Made for flooring businesses</strong>
						<span>Layouts shaped around your trade</span>
					</div>
					<div>
						<strong>Designed to convert</strong>
						<span>Calls and bookings stay easy to find</span>
					</div>
					<div>
						<strong>Ready to make your own</strong>
						<span>Your logo, services, and contact details</span>
					</div>
				</section>

				<section
					className="section services"
					id="services"
				>
					<div className="section-head">
						<div className="eyebrow">A site shaped for your trade</div>
						<h2>Show every kind of floor</h2>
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

				<section className="business-section" id="business-services">
					<div className="business-intro">
						<div className="eyebrow">More than a good-looking site</div>
						<h2>What we do for your business</h2>
						<p>
							Practical digital support for flooring businesses, from launch to
							what comes next.
						</p>
					</div>
					<div className="business-list">
						{businessServices.map((service, index) => (
							<article className="business-item" key={service.title}>
								<span className="business-number">0{index + 1}</span>
								<div>
									<h3>{service.title}</h3>
									<p>{service.text}</p>
								</div>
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
						<h2>Built around how flooring customers choose.</h2>
						<p>
							We focus on a clear service overview, trust-building details, and
							straightforward contact options. Your site can help customers compare
							services, understand your work, and take the next step with confidence.
						</p>
						<div className="checks">
							<div className="check">Service pages that make your offer clear</div>
							<div className="check">Project imagery that earns trust</div>
							<div className="check">Booking and phone links customers can find</div>
						</div>
					</div>
				</section>

				<section
					className="poster"
					id="package"
				>
					<div className="poster-copy">
						<div className="eyebrow" style={{ color: '#84CC16' }}>
							The template package
						</div>
						<h2>Your next business upgrade starts here.</h2>
						<p className="package-price">$2,000 <span>negotiable</span></p>
						<p className="package-note">
							Ready to customize with your business name, logo, services, and
							contact details.
						</p>
						<a
							className="btn btn-primary"
							href="https://calendly.com/f16mediallc/strategycall"
							target="_blank"
							rel="noreferrer"
						>
								Book your strategy call
						</a>
					</div>
				</section>
			</main>

			{selectedTemplate && (
				<div className="preview-overlay" onClick={() => setSelectedTemplate(null)}>
					<section
						className={`preview-dialog template-${selectedTemplate.style}`}
						role="dialog"
						aria-modal="true"
						aria-labelledby="preview-title"
						onClick={(event) => event.stopPropagation()}
					>
						<button className="preview-close" type="button" aria-label="Close preview" onClick={() => setSelectedTemplate(null)}>×</button>
						<div className="preview-dialog-label">F16 MEDIA TEMPLATE PREVIEW</div>
						<h2 id="preview-title">{selectedTemplate.title}</h2>
						<p>{selectedTemplate.description}</p>
						<div className="preview-dialog-image">
							<div>
								<span>FLOORING THAT FEELS LIKE HOME</span>
								<strong>Make room for a better floor.</strong>
								<a href="https://calendly.com/f16mediallc/strategycall" target="_blank" rel="noreferrer">BOOK A CONSULTATION</a>
							</div>
						</div>
						<div className="preview-dialog-services">
							<span>HARDWOOD</span><span>TILE & STONE</span><span>CARPET</span><span>VINYL PLANK</span>
						</div>
						<a className="btn btn-primary preview-dialog-cta" href="https://calendly.com/f16mediallc/strategycall" target="_blank" rel="noreferrer">Ask about this template</a>
					</section>
				</div>
			)}

			<footer className="footer">
				<div>
					<img
						className="footer-logo"
						src="/F16media.jpg"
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
