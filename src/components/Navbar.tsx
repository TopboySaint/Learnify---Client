"use client";

import Link from "next/link";
import { BookOpen, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-indigo-600 p-2 rounded-xl group-hover:bg-indigo-700 transition-colors">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              Learnify
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/courses"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50"
            >
              Courses
            </Link>
            <Link
              href="/projects"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50"
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50"
            >
              About Us
            </Link>
            <Link
              href="/faq"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50"
            >
              Contact
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50 ml-4"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="ml-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-all font-semibold shadow-sm hover:shadow-md"
            >
              Join for Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
