"use client";

import Link from "next/link";
import { useState } from "react";
import { BsBookHalf } from "react-icons/bs";



export default function Navbar2() {
    const [open, setOpen] = useState(false)

    return (
        <div>
            {/* Top bar */}
            <div className="bg-[#1f2b37] text-white text-sm py-2 w-full">
                <div className="container mx-auto flex justify-between px-4 w-[80%]">
                    <p>All course 28% off for Liberian people’s.</p>
                    <div className="flex gap-6">
                        <span>(970) 262-1413</span>
                        <span>address@gmail.com</span>
                    </div>
                </div>
            </div>

            {/* navbar */}
            <nav className=" bg-[#797ff254] w-full flex justify-center ">
                <div className="border w-[80%] mt-10 border-mainColor rounded-md ">
                    <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                        {/* Logo */}
                        <div className='flex gap-2 items-center justify-center'>
                            <BsBookHalf className='text-mainColor text-2xl' />

                            <h1 className="text-2xl font-bold text-mainColor">EduLe</h1>

                        </div>
                        {/* Desktop Menu */}
                        <ul className="hidden md:flex gap-8 text-gray-700 items-center">
                            <Link href='' className="text-mainColor font-semibold cursor-pointer">Home</Link>
                            <Link href='' className="cursor-pointer hover:text-mainColor">All Course</Link>
                            <Link href='' className="cursor-pointer hover:text-mainColor">About Us</Link>
                            <Link href='' className="cursor-pointer hover:text-mainColor">Instructors</Link>
                            <Link href='' className="cursor-pointer hover:text-mainColor">Contact</Link>
                        </ul>

                        {/* Desktop Buttons */}
                        <div className="hidden md:flex gap-4">
                            <button className="text-gray-700 hover:text-mainColor">
                                Sign In
                            </button>
                            <button className="border border-mainColor text-mainColor px-5 py-2 rounded-full hover:bg-mainColor hover:text-white transition">
                                Sign Up
                            </button>
                        </div>


                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-2xl"
                            onClick={() => setOpen(!open)}
                        >
                            ☰
                        </button>


                    </div>


                    {/* Mobile Menu */}
                    {
                        open && (
                            <div className="md:hidden bg-white">
                                <ul className="flex flex-col gap-4 px-4 py-6 text-gray-700">
                                    <Link href='' className="text-mainColor font-semibold">Home</Link >
                                    <Link href='' >All Course</Link >
                                    <Link href='' >About Us</Link >
                                    <Link href='' >Instructors</Link >
                                    <Link href='' >Contact</Link>
                                </ul>

                                <div className="flex flex-col gap-3 px-4 pb-6">
                                    <button className="text-gray-700 border rounded-full py-2">
                                        Sign In
                                    </button>
                                    <button className="bg-mainColor text-white py-2 rounded-full">
                                        Sign Up
                                    </button>
                                </div>

                            </div>
                        )
                    }
                </div>

            </nav>
        </div>
    );
}
