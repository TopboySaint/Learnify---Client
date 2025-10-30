"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join Learnify today and unlock access to thousands of courses, expert
          instructors, and a thriving community.
        </p>
        <Link
          href="/auth/signup"
          className="inline-flex items-center bg-indigo-600 text-white px-10 py-5 rounded-xl hover:bg-indigo-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl"
        >
          Get Started for Free
          <ArrowRight className="ml-2 h-6 w-6" />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
