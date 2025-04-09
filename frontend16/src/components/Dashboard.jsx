import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { format } from 'date-fns';
import { Calendar, MessageSquare, Home, LogOut } from "lucide-react";
import CommunityChat from './CommunityChat';

// Dummy data for illustration
const user = {
  name: "Ananya",
  week: 18,
  totalWeeks: 40,
  babySize: "Sweet Potato",
  nextAppointment: {
    date: "13 May, 11:00AM",
    doctor: "Dr. Sharma",
  },
  reminders: ["Take prenatal vitamin", "Drink 8 glasses of water"],
  milestones: [
    "Baby's ears are in final position",
    "You might start to feel baby move soon!",
  ],
  insights: [
    "Eat iron-rich foods to support your baby's growth.",
    "Gentle exercise like walking can help reduce back pain.",
  ],
};

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [pregnancyProgress, setPregnancyProgress] = useState(null);
  const [nextAppointment, setNextAppointment] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = localStorage.getItem('user');
        if (!userData) {
          navigate('/login');
          return;
        }

        const { id } = JSON.parse(userData);
        const response = await fetch(`http://localhost:5000/api/auth/user/${id}`);
        const data = await response.json();

        if (response.ok) {
          setUserData(data);
          // Calculate pregnancy progress
          if (data.pregDate) {
            const pregnancyDate = new Date(data.pregDate);
            const today = new Date();
            const diffTime = Math.abs(today - pregnancyDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const weeks = Math.floor(diffDays / 7);
            const days = diffDays % 7;
            setPregnancyProgress({ weeks, days });
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    const fetchNextAppointment = async () => {
      try {
        const userData = localStorage.getItem('user');
        if (!userData) return;

        const { id } = JSON.parse(userData);
        const response = await fetch(`http://localhost:5000/api/appointments/user/${id}`);
        const appointments = await response.json();

        if (response.ok && appointments.length > 0) {
          // Sort appointments by date and find the next one
          const today = new Date();
          const futureAppointments = appointments
            .map(apt => ({
              ...apt,
              date: new Date(apt.date)
            }))
            .filter(apt => apt.date >= today)
            .sort((a, b) => a.date - b.date);

          if (futureAppointments.length > 0) {
            setNextAppointment(futureAppointments[0]);
          }
        }
      } catch (error) {
        console.error('Error fetching appointments:', error);
      }
    };

    fetchUserData();
    fetchNextAppointment();
  }, [navigate]);

  // Baby size comparison based on week
  const getBabySize = (week) => {
    const sizes = {
      1: "Poppy Seed",
      2: "Sesame Seed",
      3: "Pumpkin Seed",
      4: "Blueberry",
      5: "Raspberry",
      6: "Lentil",
      7: "Blueberry",
      8: "Kidney Bean",
      9: "Grape",
      10: "Kumquat",
      11: "Lime",
      12: "Lemon",
      13: "Peach",
      14: "Apple",
      15: "Orange",
      16: "Avocado",
      17: "Turnip",
      18: "Sweet Potato",
      19: "Mango",
      20: "Banana",
      21: "Carrot",
      22: "Spaghetti Squash",
      23: "Grapefruit",
      24: "Corn",
      25: "Rutabaga",
      26: "Cucumber",
      27: "Cauliflower",
      28: "Eggplant",
      29: "Butternut Squash",
      30: "Cabbage",
      31: "Coconut",
      32: "Large Jicama",
      33: "Pineapple",
      34: "Cantaloupe",
      35: "Honeydew Melon",
      36: "Romaine Lettuce",
      37: "Swiss Chard",
      38: "Leek",
      39: "Mini Watermelon",
      40: "Pumpkin"
    };
    return sizes[week] || "Growing Baby";
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);


  if (!userData || !pregnancyProgress) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-extrabold text-pink-600 tracking-tight">
            Pregnancy Tracker
          </Link>
          <div className="flex items-center space-x-4">
            <NavLink to="/profile" className="text-gray-700 hover:text-pink-600 font-medium">
              Profile
            </NavLink>
            <NavLink
              to="/"
              className="px-4 py-2 rounded-full border border-pink-500 text-pink-600 font-semibold hover:bg-pink-50 transition"
              onClick={handleLogout}
            >
              Logout
            </NavLink>
          </div>
        </nav>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome & Progress */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
          {/* Illustration */}
          <div className="flex-1 flex justify-center md:justify-start">
            <img
              src={userData.profilePic || "https://cdn.pixabay.com/photo/2017/01/31/13/14/baby-2020333_1280.png"}
              alt="Profile"
              className="w-40 h-40 rounded-full bg-pink-100 shadow-lg object-cover"
            />
          </div>
          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome, {userData.fullName}!
            </h1>
            <p className="text-lg text-gray-600 mb-4">
              You are in <span className="font-semibold text-pink-600">Week {pregnancyProgress.weeks}</span> of your pregnancy.
            </p>
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Week 1</span>
                <span>Week 40</span>
              </div>
              <div className="w-full bg-pink-100 rounded-full h-3">
                <div
                  className="bg-pink-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(pregnancyProgress.weeks / 40) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-md text-gray-700">
              <span className="font-semibold">Baby is the size of a {getBabySize(pregnancyProgress.weeks)}!</span>
            </div>
          </div>
        </div>

        {/* Today's Overview */}
        <section className="mb-10 grid md:grid-cols-3 gap-6">
          {/* Milestones */}
          <div className="bg-white/90 rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-pink-600 mb-2">This Week's Milestones</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {user.milestones.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
          {/* Next Appointment */}
          <div className="bg-white/90 rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-pink-600 mb-2">Next Appointment</h2>
            {nextAppointment ? (
              <div className="text-gray-700">
                <div>
                  <span className="font-semibold">Date:</span> {format(new Date(nextAppointment.date), 'MMMM d, yyyy')}
                </div>
                <div>
                  <span className="font-semibold">Time:</span> {nextAppointment.appointmentTime}
                </div>
                <div>
                  <span className="font-semibold">Hospital:</span> {nextAppointment.hospitalName}
                </div>
                <div>
                  <span className="font-semibold">Doctor:</span> Dr. {nextAppointment.doctorName}
                </div>
              </div>
            ) : (
              <p className="text-gray-500">No upcoming appointments</p>
            )}
          </div>
          {/* Reminders */}
          <div className="bg-white/90 rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-pink-600 mb-2">Reminders</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {user.reminders.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-10 flex flex-wrap gap-4 justify-center">
          <Link
            to="/preg"
            className="px-6 py-3 rounded-full bg-pink-500 text-white font-semibold shadow hover:bg-pink-600 transition"
          >
            Track Symptom
          </Link>
          <NavLink
            to="notes"
            className="px-6 py-3 rounded-full bg-blue-500 text-white font-semibold shadow hover:bg-blue-600 transition"
          >
            Add Note
          </NavLink>
          <NavLink
            to="calendar"
            className="px-6 py-3 rounded-full bg-purple-500 text-white font-semibold shadow hover:bg-purple-600 transition"
          >
            View Calendar
          </NavLink>
        </section>

        {/* Community Chat */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-pink-600 mb-4">Community Chat</h2>
          <CommunityChat />
        </section>
        
        <Outlet/>
        {/* Insights & Resources */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-pink-600 mb-4">Insights & Resources</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {user.insights.map((tip, i) => (
              <div key={i} className="bg-white/80 rounded-xl p-5 shadow text-gray-700">
                {tip}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Link
              to="/resources"
              className="text-pink-500 font-medium underline hover:text-pink-700"
            >
              View All Articles & Tips
            </Link>
          </div>
        </section>
        
      </main>
      {/* Floating Chat Assistant Button */}
      <Link
        to="/chatbot"
        className="fixed bottom-8 right-8 bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 hover:scale-105 transition-transform z-50"
        style={{ zIndex: 1000 }}
      >
        <MessageSquare className="w-5 h-5" />
        <span>Chat Assistant</span>
      </Link>
    </div>
  );
};

export default Dashboard;
