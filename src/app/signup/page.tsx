"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, User, ArrowRight, BookOpen } from "lucide-react";
import AuthLogo from "@/components/auth/AuthLogo";
import FormInput from "@/components/auth/FormInput";
import PasswordInput from "@/components/auth/PasswordInput";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

const SignupPage = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Signup Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-md w-full space-y-8">
          {/* Logo */}
          <AuthLogo
            title="Create your account"
            subtitle="Start your learning journey today"
          />

          {/* Signup Form */}
          <form className="mt-8 space-y-6">
            <div className="space-y-4">
              {/* Name Input */}
              <FormInput
                id="name"
                name="name"
                type="text"
                label="Full Name"
                icon={User}
                placeholder="John Doe"
              />

              {/* Email Input */}
              <FormInput
                id="email"
                name="email"
                type="email"
                label="Email Address"
                icon={Mail}
                placeholder="john@example.com"
              />

              {/* Password Input */}
              <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="••••••••"
              />
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-600 border-gray-300 rounded"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                I agree to the{" "}
                <Link href="/terms" className="text-indigo-600 hover:text-indigo-700 font-medium">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-indigo-600 hover:text-indigo-700 font-medium">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl group"
            >
              Create Account
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <SocialLoginButtons />

            {/* Login Link */}
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side - Image & Info */}
      <div className="hidden lg:flex lg:flex-1 relative bg-indigo-600">
        <div className="absolute inset-0">
          <Image
            src="/wes-hicks-4-EeTnaC1S4-unsplash.jpg"
            alt="Students learning"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <h2 className="text-4xl font-bold mb-6">
            Join 50,000+ Learners Worldwide
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">10,000+ Courses</h3>
                <p className="text-indigo-100">Access a vast library of expert-led courses</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Learn at Your Pace</h3>
                <p className="text-indigo-100">Flexible schedule, lifetime access</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <ArrowRight className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Career Growth</h3>
                <p className="text-indigo-100">Earn certificates and advance your career</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
