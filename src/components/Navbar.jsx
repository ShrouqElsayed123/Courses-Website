"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const toggleMobile = () => setMobileOpen(!mobileOpen);
  const toggleCat = () => setCatOpen(!catOpen);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MyCourses
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">

          <Link href="/" className="hover:text-blue-600">Home</Link>

          <Link href="/courses" className="hover:text-blue-600">Courses</Link>

          {/* Categories Dropdown */}
          <div className="relative">
            <button
              onClick={toggleCat}
              className="flex items-center gap-1 hover:text-blue-600"
            >
              Categories <ChevronDown size={18} />
            </button>

            {catOpen && (
              <div className="absolute mt-2 w-40 bg-white shadow-lg rounded-md p-3">
                <Link href="/category/development" className="block py-1 hover:text-blue-600">Development</Link>
                <Link href="/category/design" className="block py-1 hover:text-blue-600">Design</Link>
                <Link href="/category/marketing" className="block py-1 hover:text-blue-600">Marketing</Link>
                <Link href="/category/business" className="block py-1 hover:text-blue-600">Business</Link>
              </div>
            )}
          </div>

          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>

          {/* Login/Signup */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
            <Link
              href="/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={toggleMobile}>
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white px-5 py-4 shadow-lg space-y-4">

          <Link href="/" className="block hover:text-blue-600">Home</Link>
          <Link href="/courses" className="block hover:text-blue-600">Courses</Link>

          {/* Categories Mobile */}
          <div>
            <button
              onClick={toggleCat}
              className="flex items-center gap-1 hover:text-blue-600"
            >
              Categories <ChevronDown size={18} />
            </button>

            {catOpen && (
              <div className="mt-2 ml-3 space-y-2">
                <Link href="/category/development" className="block hover:text-blue-600">Development</Link>
                <Link href="/category/design" className="block hover:text-blue-600">Design</Link>
                <Link href="/category/marketing" className="block hover:text-blue-600">Marketing</Link>
                <Link href="/category/business" className="block hover:text-blue-600">Business</Link>
              </div>
            )}
          </div>

          <Link href="/about" className="block hover:text-blue-600">About</Link>
          <Link href="/contact" className="block hover:text-blue-600">Contact</Link>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-3">
            <Link
              href="/login"
              className="w-full text-center border border-gray-400 py-2 rounded-lg hover:border-blue-600 hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
