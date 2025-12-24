"use client";

import Link from "next/link";
import { BookOpen, Menu, X, GraduationCap } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            
            {/* Instructor Portal - Purple Badge */}
            <Link
              href="/instructor/auth/login"
              className="px-4 py-2 text-purple-600 hover:text-purple-700 font-medium transition-colors rounded-lg hover:bg-purple-50 flex items-center gap-2 ml-2"
            >
              <GraduationCap className="h-4 w-4" />
              Teach on Learnify
            </Link>
            
            <Link
              href="/auth/login"
              className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors rounded-lg hover:bg-indigo-50 ml-4"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="ml-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-all font-semibold shadow-sm hover:shadow-md"
            >
              Join for Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/courses"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/projects"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/faq"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              
              {/* Instructor Portal Link */}
              <div className="border-t border-gray-200 my-2 pt-2">
                <Link
                  href="/instructor/auth/login"
                  className="flex items-center gap-2 px-4 py-3 text-purple-600 hover:text-purple-700 hover:bg-purple-50 font-medium transition-colors rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <GraduationCap className="h-4 w-4" />
                  Teach on Learnify
                </Link>
              </div>
              
              <Link
                href="/auth/login"
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition-colors rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="block mx-2 mt-2 bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-all font-semibold text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Join for Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
