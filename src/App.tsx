/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home as HomeIcon, Search, GraduationCap, BookOpen, MessageCircle, User, CreditCard, Menu, X, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import ExploreSearch from "./pages/Search";
import Learning from "./pages/Learning";
import Stories from "./pages/Stories";
import AIAssistant from "./pages/AIAssistant";
import Profile from "./pages/Profile";
import Subscription from "./pages/Subscription";
import ExamPrep from "./pages/ExamPrep";
import ResumeBuilder from "./pages/ResumeBuilder";

function BottomNav() {
  const location = useLocation();
  const navItems = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "Search", path: "/search", icon: Search },
    { name: "Learning", path: "/learning", icon: GraduationCap },
    { name: "Exams", path: "/exams", icon: Trophy },
    { name: "AI", path: "/ai", icon: MessageCircle },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 pb-safe md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              location.pathname === item.path ? "text-orange-500" : "text-gray-400"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] mt-1 font-medium">{item.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

function DesktopNav() {
  const location = useLocation();
  const navItems = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "Search", path: "/search", icon: Search },
    { name: "Learning", path: "/learning", icon: GraduationCap },
    { name: "Exam Prep", path: "/exams", icon: Trophy },
    { name: "Stories", path: "/stories", icon: BookOpen },
    { name: "AI Assistant", path: "/ai", icon: MessageCircle },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav className="hidden md:block sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">NAVDRASH</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-500 hover:text-orange-500 hover:bg-orange-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/pricing"
              className="ml-4 px-4 py-2 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition-colors"
            >
              Go Premium
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F9FAFB] font-sans text-gray-900 pb-20 md:pb-0">
        <DesktopNav />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<ExploreSearch />} />
              <Route path="/learning" element={<Learning />} />
              <Route path="/exams" element={<ExamPrep />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/ai" element={<AIAssistant />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/resume" element={<ResumeBuilder />} />
              <Route path="/pricing" element={<Subscription />} />
            </Routes>
          </AnimatePresence>
        </main>
        <BottomNav />
      </div>
    </Router>
  );
}


