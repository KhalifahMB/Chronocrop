import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/icons/logo.png";

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<nav
			className="w-full bg-white shadow relative z-20"
			data-node-id="24:366"
		>
			<div className="max-w-[1280px] mx-auto flex items-center justify-between h-20 px-[50px] sm:px-[50px] w-full">
				{/* Logo and Brand */}
				<div className="flex items-center gap-4">
					<img src={logo} alt="ChronoCrop Logo" className="w-14 h-14" />

					<div className="flex flex-col justify-center">
						<span className="font-bold text-2xl text-gray-800">
							ChronoCrop
						</span>
						<span className="text-sm text-gray-500">
							Planting & harvest advice
						</span>
					</div>
				</div>

				{/* Desktop Nav */}
				<div className="hidden md:flex gap-6 items-center">
					<Link
						to="/"
						className="px-4 py-2 text-gray-700 hover:text-green-600"
					>
						Home
					</Link>
					<Link
						to="/#features"
						className="px-4 py-2 text-gray-700 hover:text-green-600"
					>
						Features
					</Link>
					<Link
						to="/how-it-works"
						className="px-4 py-2 text-gray-700 hover:text-green-600"
					>
						How it Works
					</Link>
					<Link
						to="/contact"
						className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2"
					>
						Get Started
					</Link>
				</div>

				{/* Hamburger for Mobile */}
				<button
					className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
					onClick={() => setMenuOpen((open) => !open)}
					aria-label="Toggle menu"
				>
					<span
						className={`block w-6 h-0.5 bg-gray-800 mb-1 transition-all ${
							menuOpen ? "rotate-45 translate-y-2" : ""
						}`}
					></span>
					<span
						className={`block w-6 h-0.5 bg-gray-800 mb-1 transition-all ${
							menuOpen ? "opacity-0" : ""
						}`}
					></span>
					<span
						className={`block w-6 h-0.5 bg-gray-800 transition-all ${
							menuOpen ? "-rotate-45 -translate-y-2" : ""
						}`}
					></span>
				</button>
			</div>

			{/* Mobile Nav */}
			{menuOpen && (
				<div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg animate-fade-in z-10">
					<div className="flex flex-col gap-2 py-4 px-6">
						<Link
							to="/"
							className="py-2 text-gray-700 hover:text-green-600"
							onClick={() => setMenuOpen(false)}
						>
							Home
						</Link>
						<Link
							to="/features"
							className="py-2 text-gray-700 hover:text-green-600"
							onClick={() => setMenuOpen(false)}
						>
							Features
						</Link>
						<Link
							to="/how-it-works"
							className="py-2 text-gray-700 hover:text-green-600"
							onClick={() => setMenuOpen(false)}
						>
							How it Works
						</Link>
						<Link
							to="/contact"
							className="py-2 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-2 justify-center"
							onClick={() => setMenuOpen(false)}
						>
							<img src={buttonIcon} alt="CTA" className="w-4 h-4" />
							Get Started
						</Link>
					</div>
				</div>
			)}
		</nav>
	);
}
