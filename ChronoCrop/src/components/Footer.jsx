import React, { useState } from "react";
import logo from "../assets/icons/logo.png";

export default function Footer() {
	return (
		<footer className="w-full bg-gray-800 text-white py-8 ">
			<div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
				<div className="text-lg font-bold">
					<img src={logo} alt="ChronoCrop Logo" className="w-14 h-14 " />
					ChronoCrop
				</div>
				<div className="text-gray-400">
					Empowering farmers with data-driven insights for a more
					prosperous future.
				</div>
				<div className="flex gap-4">
					<a href="#" className="hover:text-green-400">
						Twitter
					</a>
					<a href="#" className="hover:text-green-400">
						Facebook
					</a>
					<a href="#" className="hover:text-green-400">
						LinkedIn
					</a>
				</div>
			</div>
			<div className="text-center text-gray-500 mt-4">
				© 2025 ChronoCrop. All rights reserved.
			</div>
		</footer>
	);
}
