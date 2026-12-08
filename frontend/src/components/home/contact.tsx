import React, { useState } from "react";
import emailjs from "emailjs-com";
import { contactLinks } from "../../data/content";

const Contact: React.FC = () => {
	const [formData, setFormData] = useState({ from_name: "", from_email: "", message: "" });
	const [status, setStatus] = useState<string>("");

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const form = e.target as HTMLFormElement;

		emailjs.sendForm("service_15pcu43", "template_74v9w78", form, "jpI50jt1j2bQIT96E").then(
			() => setStatus("Message sent, thank you!"),
			() => setStatus("There was an error sending your message.")
		);
	};

	return (
		<section id="contact" className="section section-contact">
			<div className="section-heading">
				<span className="section-number">06</span>
				<h2>Contact</h2>
			</div>

			<div className="contact-links">
				{contactLinks.map((link) => (
					<a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-link">
						{link.label}
					</a>
				))}
			</div>

			<form onSubmit={handleSubmit} className="contact-form">
				<div className="form-field">
					<label htmlFor="name">Name</label>
					<input type="text" id="name" name="from_name" value={formData.from_name} onChange={handleChange} required />
				</div>
				<div className="form-field">
					<label htmlFor="email">Email</label>
					<input type="email" id="email" name="from_email" value={formData.from_email} onChange={handleChange} required />
				</div>
				<div className="form-field">
					<label htmlFor="message">Message</label>
					<textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} required />
				</div>
				<button type="submit" className="form-submit">
					Send
				</button>
				{status && <p className="form-status">{status}</p>}
			</form>
		</section>
	);
};

export default Contact;
