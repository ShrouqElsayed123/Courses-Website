"use client";

import Image from "next/image";
import { Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="bg-[#797ff254] overflow-hidden">

            {/* Hero content */}
            <div className="container w-full flex items-center justify-center mx-auto px-4 
           py-16">
                <div className='w-[80%]  grid md:grid-cols-2 gap-12 items-center justify-between  '>
                    {/* Left */}
                    <div>
                        <p className="text-mainColor mb-4">Start your favourite course</p>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                            Now learning from <br /> anywhere, and <br /> build your <span className="text-mainColor">bright</span> career.
                        </h2>

                        <p className="text-gray-600 mt-6 max-w-md">
                            It has survived not only five centuries but also the leap into electronic typesetting.
                        </p>

                        <div className="flex items-center gap-6 mt-8">
                            <button className="bg-mainColor text-white px-6 py-3 rounded-full">
                                Start A Course
                            </button>

                            <button className="w-12 h-12 rounded-full border border-mainColor flex items-center justify-center text-mainColor">
                                <Play size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="relative">
                        <Image
                            src="/hero-girl2.png" // حطي الصورة هنا
                            alt="student"
                            width={500}
                            height={600}
                            className="relative z-10"
                        />

                        {/* Courses badge */}
                        <div className="absolute top-1/3 -left-10 bg-mainColor text-white rounded-full w-32 h-32 flex flex-col items-center justify-center">
                            <p className="text-xl font-bold">1,235</p>
                            <span className="text-sm">Courses</span>
                        </div>

                        {/* Rating */}
                        {/* <div className="absolute top-10 right-0 bg-white rounded-full w-24 h-24 flex flex-col items-center justify-center shadow">
                        <p className="font-bold text-mainColor">4.8 ⭐</p>
                        <span className="text-xs text-gray-500">Rating</span>
                    </div> */}
                    </div>
                </div>
            </div>
        </section>
    );
}
