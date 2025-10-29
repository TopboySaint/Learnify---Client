"use client";

import Link from "next/link";
import Image from "next/image";
import { BookOpen, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import FormInput from "@/components/user/auth/FormInput";
import PasswordInput from "@/components/user/auth/PasswordInput";

const LoginPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-indigo-200 rounded-full opacity-50"></div>
      <div className="absolute top-40 left-20 w-16 h-16 bg-purple-200 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-1/4 w-12 h-12 bg-pink-200 rounded-full opacity-50"></div>
      <div className="absolute bottom-40 left-1/3 w-24 h-24 bg-indigo-100 rounded-full opacity-40"></div>

      <div className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-indigo-600 p-2.5 rounded-xl">
                <Link href={'/'}><BookOpen className="h-7 w-7 text-white" /></Link>
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900">Learnify</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Login</h1>
            <p className="text-gray-500 mb-8">
              Please enter your username and password to login
            </p>

            {/* Form */}
            <form className="space-y-5">
              {/* Email */}
              <FormInput
                id="email"
                name="email"
                type="email"
                label="Email"
                icon={Mail}
                placeholder="saintdevelops@outlook.com"
              />

              {/* Password */}
              <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="••••••••"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Login
              </button>
            </form>

            {/* Signup Link */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Don&apos;t have an account?{" "}
              <Link href="/auth/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Sign up here
              </Link>
            </p>
          </div>

          {/* Right Side - Image */}
          <div className="hidden md:block">
            <div className="relative">
              <Image
                src="/Pair programming-rafiki.png"
                alt="Learning illustration"
                width={600}
                height={500}
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
