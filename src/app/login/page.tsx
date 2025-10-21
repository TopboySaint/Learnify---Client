"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight } from "lucide-react";
import AuthLogo from "@/components/auth/AuthLogo";
import FormInput from "@/components/auth/FormInput";
import PasswordInput from "@/components/auth/PasswordInput";
import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-md w-full space-y-8">
          {/* Logo */}
          <AuthLogo
            title="Welcome back"
            subtitle="Sign in to continue your learning journey"
          />

          {/* Login Form */}
          <form className="mt-8 space-y-6">
            <div className="space-y-4">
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

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="rememberMe"
                  name="rememberMe"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-600 border-gray-300 rounded"
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl group"
            >
              Sign In
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <SocialLoginButtons />

            {/* Signup Link */}
            <p className="text-center text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign up for free
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side - Image & Info */}
      <div className="hidden lg:flex lg:flex-1 relative bg-indigo-600">
        <div className="absolute inset-0">
          <Image
            src="/tim-mossholder-WE_Kv_ZB1l0-unsplash.jpg"
            alt="Learning environment"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <h2 className="text-4xl font-bold mb-6">
            Continue Your Learning Journey
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Access your courses, track your progress, and achieve your goals.
          </p>
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Course Progress</span>
                <span className="text-sm font-bold">75%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white rounded-full h-2 w-3/4"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl font-bold">12</div>
                <div className="text-sm text-indigo-100">Courses Enrolled</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl font-bold">8</div>
                <div className="text-sm text-indigo-100">Certificates Earned</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
