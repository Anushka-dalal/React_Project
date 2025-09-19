import React from "react";
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center px-8 py-4 bg-white/10 backdrop-blur-md shadow-md">
          <h1 className="text-2xl font-bold text-white">MySystem</h1>
          <nav>
            <ul className="flex space-x-6 text-white font-medium">
              <li className="hover:text-gray-200 cursor-pointer">Home</li>
              <li className="hover:text-gray-200 cursor-pointer">About</li>
              <li className="hover:text-gray-200 cursor-pointer">Contact</li>
            </ul>
          </nav>
        </header>

        {/* Main content */}
        <main className="flex-grow flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg w-full text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome!</h2>
            <p className="text-gray-600 mb-6">
              This system helps you manage tasks efficiently and stay
              productive. Get started to explore features or register to create
              your account.
            </p>

            <div className="flex justify-center gap-4">
              <Link to="/login">
                <button className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition">
                  Get Started
                </button>
              </Link>
              <Link to="/register">
                <button className="px-6 py-2 rounded-lg border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition">
                  Register
                </button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default Welcome;
