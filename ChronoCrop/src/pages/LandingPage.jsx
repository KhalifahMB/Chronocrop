import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Aipowered from "../assets/images/Ai Idea.png";
import Weather from "../assets/images/Weather.png";
import timeline from "../assets/images/timeline.png";

// how it works images
import Croplocation from "../assets/images/crop monitoring.png";
import Recommendedtime from "../assets/images/times.png";
import Reminder from "../assets/images/Mark on calendar.png";

export default function LandingPage() {
	return (
		<>
			<Navbar />
			<div className="w-full bg-gray-50">
				{/* Hero Section */}
				<section>
					<div className="flex flex-col items-center justify-center w-full px-4 pt-12 pb-8 bg-white sm:px-8">
						<h1 className="max-w-3xl mb-4 text-4xl font-bold leading-tight text-center text-gray-900 sm:text-5xl">
							Smarter Farming, Better Yields
						</h1>
						<p className="max-w-2xl mb-8 text-lg text-center text-gray-600 sm:text-xl">
							Your trusted partner for smarter farming in Northern
							Nigeria. Get planting and harvest predictions tailored to
							your location and crop.
						</p>
						<button className="px-8 py-4 text-lg font-semibold text-white transition bg-green-500 rounded-lg shadow hover:bg-green-600">
							Get Started
						</button>
					</div>
				</section>
				{/* Core Features Section */}
				<section className="grid w-full grid-cols-1 gap-8 px-4 py-12 mx-auto max-w-7xl sm:px-8 md:grid-cols-3">
					<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl ">
						<div className="flex items-center justify-center w-16 h-16 p-2 mb-4 bg-green-100 rounded-full">
							<img src={Aipowered} alt="" srcset="" />
						</div>
						<h3 className="mb-2 text-xl font-semibold">
							AI-Powered Predictions
						</h3>
						<p className="text-gray-600">
							Get highly accurate planting and harvest date predictions
							based on local climate data.
						</p>
					</div>
					<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl">
						<div className="flex items-center justify-center w-16 h-16 p-2 mb-4 bg-blue-100 rounded-full">
							<img src={Weather} alt="" srcset="" />
						</div>
						<h3 className="mb-2 text-xl font-semibold">
							Real-Time Weather Data
						</h3>
						<p className="text-gray-600">
							Receive timely weather alerts and insights that could
							impact your crops.
						</p>
					</div>
					<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl">
						<div className="flex items-center justify-center w-16 h-16 p-2 mb-4 bg-yellow-100 rounded-full">
							<img src={timeline} alt="" srcset="" />
						</div>
						<h3 className="mb-2 text-xl font-semibold">
							Personalized Crop Timeline
						</h3>
						<p className="text-gray-600">
							Visualize your crop's lifecycle from planting to harvest
							with an easy-to-read timeline.
						</p>
					</div>
				</section>
				{/* How it Works Section */}
				<section className="w-full px-4 py-12 mx-auto max-w-7xl sm:px-8">
					<h2 className="mb-8 text-3xl font-bold text-center text-gray-900">
						Simple to Use, Powerful Results
					</h2>
					<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
						<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl">
							<img
								src={Croplocation}
								className="flex items-center justify-center mb-4 bg-gray-100 rounded-full w-50 h-50"
							/>
							<h4 className="mb-2 text-lg font-semibold">
								Enter your location & crop
							</h4>
							<p className="text-gray-600">
								Type your village, LGA or drop a pin to set your farm
								location.
							</p>
						</div>
						<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl">
							<img
								src={Recommendedtime}
								className="flex items-center justify-center mb-4 bg-gray-100 rounded-full w-50 h-50"
							/>
							<h4 className="mb-2 text-lg font-semibold">
								Get recommended times
							</h4>
							<p className="text-gray-600">
								Receive planting and harvest windows tailored to your
								farm’s weather & soil.
							</p>
						</div>
						<div className="flex flex-col items-center p-6 text-center bg-white shadow rounded-xl">
							<img
								src={Reminder}
								className="flex items-center justify-center mb-4 bg-gray-100 rounded-full w-50 h-50"
							/>
							<h4 className="mb-2 text-lg font-semibold">
								Get reminders
							</h4>
							<p className="text-gray-600">
								Opt in for SMS or email reminders before your planting
								window begins.
							</p>
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</>
	);
}
