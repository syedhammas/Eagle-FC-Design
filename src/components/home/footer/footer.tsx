import Image from "next/image";
import React from "react";

export default function Footer() {
    return (
        <footer className="relative text-white">
            <div className="relative bg-[url('/footer-bg.png')] bg-cover bg-center bg-no-repeat px-4 sm:px-40 py-10 sm:py-12">

                {/* Main Content Grid */}
                <div className="flex flex-col lg:flex-row lg:justify-between gap-10 lg:gap-12">

                    {/* Left Side: Logo + Menus */}
                    <div className="flex flex-col gap-8 lg:gap-24 w-full lg:w-auto">

                        {/* Logo + Title */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <img src="f-logo.svg" alt="logo" className="w-16 sm:w-32" />
                            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight">
                                EAGLES<br />FOOTBALL CLUB
                            </h2>
                        </div>

                        {/* Menu Sections */}
                        <div className="grid grid-cols-3 pl-2 sm:pl-12  sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-16">

                            {/* Menu */}
                            <div>
                                <h3 className="text-[#C5A464] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">Menu</h3>
                                <span className="block w-10 h-[1px] bg-[#C5A464] mb-4 sm:mb-6"></span>
                                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base font-semibold text-gray-300">
                                    <li className="hover:text-white cursor-pointer">Home</li>
                                    <li className="hover:text-white cursor-pointer">Academics</li>
                                    <li className="hover:text-white cursor-pointer">Programs</li>
                                    <li className="hover:text-white cursor-pointer">About Us</li>
                                </ul>
                            </div>

                            {/* Programs */}
                            <div>
                                <h3 className="text-[#C5A464] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">Programs</h3>
                                <span className="block w-10 h-[1px] bg-[#C5A464] mb-4 sm:mb-6"></span>
                                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base font-semibold text-gray-300">
                                    <li className="hover:text-white cursor-pointer">For Kids</li>
                                    <li className="hover:text-white cursor-pointer">For Teen</li>
                                    <li className="hover:text-white cursor-pointer">Professional</li>
                                    <li className="hover:text-white cursor-pointer">Private</li>
                                </ul>
                            </div>

                            {/* About Us */}
                            <div>
                                <h3 className="text-[#C5A464] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">About Us</h3>
                                <span className="block w-10 h-[1px] bg-[#C5A464] mb-4 sm:mb-6"></span>
                                <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base font-semibold text-gray-300">
                                    <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                                    <li className="hover:text-white cursor-pointer">Contact</li>
                                    <li className="hover:text-white cursor-pointer">FAQ</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Newsletter */}
                    <div className="flex flex-col justify-center items-start w-full lg:w-auto gap-4">
                        <p className="text-xs sm:text-sm md:text-base mb-2 sm:mb-4 text-gray-300">Sign up for our Newsletter</p>
                        <div className="relative w-full sm:max-w-xs">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="w-full bg-transparent px-3 py-2 pr-10 border border-[#C5A464] text-sm sm:text-lg md:text-2xl font-extrabold placeholder-white text-white focus:outline-none"
                            />

                            <button
                                type="submit"
                                className="absolute right-0 top-1/2 -translate-y-1/2 text-white text-lg sm:text-2xl font-bold hover:bg-[#C5A464] w-12 h-12 transition-colors"
                            >
                                →
                            </button>
                        </div>

                        {/* Social Media Icons */}
                        <div className="flex gap-2 sm:gap-3 mt-4">
                            <Image src="/tikTok.svg" alt="TikTok" width={65} height={20} />
                            <Image src="/youtube.svg" alt="YouTube" width={20} height={20} />
                            <Image src="/twitter.svg" alt="Twitter" width={20} height={20} />
                            <Image src="/instagram.svg" alt="Instagram" width={20} height={20} />
                            <Image src="/facebook.svg" alt="Facebook" width={20} height={20} />
                        </div>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="pt-6 mt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left">
                    <p className="text-[18px] sm:text-xl text-white">
                        2022 EAGLES FOOTBALL. All rights reserved
                    </p>

                    <div className="flex items-center gap-3 flex-wrap justify-center">
                        <span className="text-[15px] sm:text-2xl font-extrabold text-white">MEMBER OF</span>

                        {/* Logos */}
                        <div className="flex items-center gap-2 sm:gap-5">
                            <img src="img-1.svg" alt="logo" />
                            <img src="usys.svg" alt="logo" />
                            <img src="usa.svg" alt="logo" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
