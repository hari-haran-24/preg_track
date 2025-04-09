import React from "react";
import { Link, NavLink } from "react-router-dom";
// You can replace this with your own SVG or a Lottie animation for extra delight!
import  homeimg from './images/image.png'
// You can replace this with your own SVG or a Lottie animation for extra delight!
const HeroIllustration = () => (
  <img
    src={homeimg}
    alt="Pregnancy Illustration"
    className="w-[300px] max-w-lg mx-auto md:mx-0  mix-"
    loading="lazy"
  />
);

const features = [
  {
    title: "Track Baby Growth",
    desc: "See your baby's development week by week with beautiful visuals and helpful info.",
    iconBg: "bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50",
    iconColor: "text-pink-500",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "Reminders & Appointments",
    desc: "Never miss a checkup or medication with smart, customizable reminders.",
    iconBg: "bg-gradient-to-br from-blue-200 via-blue-100 to-blue-50",
    iconColor: "text-blue-500",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    title: "Expert Tips",
    desc: "Daily health advice and articles curated by pregnancy specialists.",
    iconBg: "bg-gradient-to-br from-purple-200 via-purple-100 to-purple-50",
    iconColor: "text-purple-500",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "Community Support",
    desc: "Connect with moms-to-be, share experiences, and get support.",
    iconBg: "bg-gradient-to-br from-teal-200 via-teal-100 to-teal-50",
    iconColor: "text-teal-500",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="7" r="4" />
        <path d="M5.5 21a7.5 7.5 0 0113 0" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex flex-col overflow-x-hidden">
      {/* Decorative Blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-pink-100 rounded-full opacity-30 blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-2xl pointer-events-none z-0"></div>

      {/* Navbar */}
      <header className="w-full bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-extrabold text-pink-600 tracking-tight drop-shadow-sm"
          >
            Pregnancy Tracker
          </Link>
          <div className="hidden md:flex space-x-6 items-center">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full border border-pink-500 text-pink-600 font-semibold hover:bg-pink-50 transition ${
                  isActive ? "bg-pink-50" : ""
                }`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full bg-pink-500 text-white font-semibold shadow hover:bg-pink-600 transition ${
                  isActive ? "bg-pink-600" : ""
                }`
              }
            >
              Sign Up
            </NavLink>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-4 py-12 md:py-20 gap-12 z-10">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4 drop-shadow-sm">
            Your Pregnancy Journey, <span className="text-pink-500">Beautifully Tracked</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl">
            Stay informed, organized, and supported from the first week to delivery. Designed with love for moms-to-be.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/login"
              className="px-8 py-3 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-colors"
          >
            Get Started
          </Link>
            <Link
              to="/chatbot"
              className="px-8 py-3 bg-purple-500 text-white rounded-full font-semibold hover:bg-purple-600 transition-colors"
            >
              Chat with AI Assistant
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="w-full max-w-lg">{HeroIllustration()}</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative bg-white/80 py-14 z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">
            You'll Love Our App
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-7 flex flex-col items-center shadow-xl hover:shadow-2xl transition-shadow duration-200 group bg-white/70 backdrop-blur-md border border-white/40 ${feature.iconBg}`}
                style={{
                  boxShadow:
                    "0 8px 32px 0 rgba(31, 38, 135, 0.1), 0 1.5px 4px 0 rgba(255, 182, 193, 0.15)",
                }}
              >
                <div className={`mb-4 w-16 h-16 flex items-center justify-center rounded-full shadow-lg border border-white/60 ${feature.iconBg}`}>
                  <span className={`text-3xl ${feature.iconColor}`}>{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-12 text-center z-10">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">About the App</h3>
        <p className="text-gray-700 max-w-2xl mx-auto mb-5">
          Our mission is to empower expecting parents with knowledge, organization, and a sense of community. Designed with love and backed by science, our app guides you through every stage of pregnancy.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-pink-50 py-5 mt-auto z-10">
        <div className="container mx-auto text-center text-gray-400 text-sm">
          © 2025 Pregnancy Tracker App. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
