"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { IoMdClose } from "react-icons/io";
import { FiSearch } from "react-icons/fi";


export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { label: "About", href: "/about" },
        { label: "Programs", href: "/programs" },
        { label: "Coaches", href: "/coaches" },
        { label: "Events", href: "/events" },
        { label: "Resources", href: "/resources" },
        { label: "News", href: "/news" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <div className="w-full">
            {/* Top Bar */}
            <div className="relative bg-[#C5A464] h-[51px] flex items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Mobile Hamburger */}
                <button
                    className="lg:hidden w-[50px] h-[50px] text-2xl z-20 text-[#FFFFFF]"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? "✖" : "☰"}
                </button>


                {/* Left Black Triangle */}
                <div
                    className="absolute left-0 top-0 w-[150px] sm:w-[160px] h-[51px] bg-black z-10"
                    style={{
                        clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
                    }}
                />



                {/* Right Side Content */}
                <div className="hidden lg:flex items-end md:items-end justify-end w-full gap-3 z-10">
                    <span className="text-white mr-5 text-[13px] px-2 py-0.5 rounded">
                        Sponsored by
                    </span>
                    <Image src="/adidas.svg" alt="Adidas" width={37} height={34} />
                    <Image src="/toyota.svg" alt="Toyota" width={30} height={24} />

                    {/* Social Icons */}
                    <div className="flex gap-5 ml-8 mr-8 text-white">
                        <Image src="/facebook.svg" alt="Facebook" width={20} height={20} />
                        <Image src="/instagram.svg" alt="Instagram" width={20} height={20} />
                        <Image src="/twitter.svg" alt="Twitter" width={20} height={20} />
                        <Image src="/youtube.svg" alt="YouTube" width={20} height={20} />
                        <Image src="/tikTok.svg" alt="TikTok" width={65} height={20} />
                        <Image src="/linkedin.svg" alt="LinkedIn" width={20} height={20} />
                    </div>
                </div>


                {/* Search Icon */}
                <button className="ml-auto text-white flex items-end justify-end text-2xl z-20 block lg:hidden">
                    <FiSearch />
                </button>

            </div>

            {/* Bottom Black Nav (Desktop) */}
            <div className="hidden lg:flex bg-black h-[70px] items-center border-t-2 border-white justify-center">
                {/* Logo */}
                <div className="relative flex items-center justify-start mt-1 px-4 sm:pl-12 lg:pl-9  z-[10]">
                    <Link href="/">
                        <Image
                            src="/logo.svg"
                            alt="Eagles FC Logo"
                            width={90}
                            height={100}
                            className="cursor-pointer sm:mt-[-12px] sm:mr-10 w-[28px] sm:w-[100px] h-auto"
                        />
                    </Link>
                </div>
                <div className="flex gap-8 text-[16px] uppercase font-bold">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`cursor-pointer px-4 py-2 ${isActive
                                    ? "bg-[#C5A464] text-black"
                                    : "text-white hover:text-black hover:bg-[#E6C77F]"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden fixed top-0 left-0 w-full h-full bg-[#292A2B] z-30 flex flex-col">
                    <div className="flex items-center justify-between px-4 py-4">
                        <button
                            className="text-white text-3xl"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <IoMdClose />
                        </button>
                        <Link href="/">
                            <Image
                                src="/logo.svg"
                                alt="Eagles FC Logo"
                                width={40}
                                height={40}
                            />
                        </Link>
                    </div>

                    {/* Menu Items */}
                    <div className="w-full">
                        <nav className="flex justify-center items-center md:text-2xl flex-col mt-4 w-full">
                            {menuItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`px-4 py-3 font-bold text-sm uppercase w-full text-center ${isActive
                                            ? "bg-[#C5A464] text-black"
                                            : "text-white hover:text-black hover:bg-[#E6C77F]"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
}
