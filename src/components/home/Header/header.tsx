import React from 'react'
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    return (
        <section>
            {/* Hero Section */}
            <div className="min-h-screen bg-[url('/mobile-m-bg.png')] sm:bg-[url('/hero-shade.png')] bg-center flex sm:p-8 lg:p-16 bg-no-repeat bg-cover">
                <div className="max-w-4xl mt-40 sm:mt-20 px-8 sm:px-4 ">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#C5A464] leading-tight mb-6">
                        EXCELLENCE IN FOOTBALL & EDUCATION
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10">
                        Create the best soccer development environment for ambitious <br /> players that want to train and play the game at the highest level.                    </p>

                    <div className="flex flex-row sm:flex-row items-center  sm:space-y-0 sm:space-x-6">
                        <Link href="/contact">
                            <button className="bg-[#C5A464] cursor-pointer text-black font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-[#C09B2E] transition duration-300 w-full sm:w-auto">
                                Get started
                            </button>
                        </Link>

                        <Link href="/programs">
                            <button className="text-white font-semibold flex justify-center cursor-pointer py-3 px-8 rounded-lg hover:bg-white hover:text-black transition duration-300 w-full sm:w-auto">
                                Our programs
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Upcoming Matches */}
            <section className="flex justify-center items-center py-8 bg-transparent">
                <div className="bg-white rounded-md sm:shadow-lg flex flex-col lg:flex-row lg:gap-60 mt-[-120px] px-6 py-6 w-full max-w-[1300px]">
                    {/* Heading */}
                    <div className="lg:mr-12 text-center items-center justify-center flex lg:text-left mb-4 lg:mb-0">
                        <h2 className="text-[#C5A464] text-3xl text- font-bold leading-tight">UPCOMING<br />MATCHES</h2>
                    </div>
                    {/* Matches */}
                    <div className="flex flex-col sm:flex-row sm:gap-12 gap-6 items-center justify-center">
                        {/* Match 1 */}
                        <div className="flex items-center p-3 shadow-lg sm:shadow-[0px] gap-4">
                            <Image src="/m1.svg" alt="Team 1" width={80} height={80} className="sm:w-[124px] sm:h-[124px]" />
                            <div className="flex flex-col items-center">
                                <span className="text-gray-700 font-semibold text-base">BOYS U13</span>
                                <span className="text-[#C5A464] font-bold text-sm">VS</span>
                                <span className="text-gray-500 text-xs mt-2">Monday, June 20, 2023</span>
                                <span className="text-gray-400 text-xs">Nebraska League</span>
                            </div>
                            <Image src="/m2.svg" alt="Eagles" width={60} height={80} className="sm:w-[92px] sm:h-[120px]" />
                        </div>
                        {/* Match 2 */}
                        <div className="flex items-center p-3 shadow-lg sm:shadow-[0px] gap-4">
                            <Image src="/m3.svg" alt="Team 2" width={80} height={80} className="sm:w-[87px] sm:h-[128px]" />
                            <div className="flex flex-col items-center">
                                <span className="text-gray-700 font-semibold text-base">BOYS U11</span>
                                <span className="text-[#C5A464] font-bold text-sm">VS</span>
                                <span className="text-gray-500 text-xs mt-2">Monday, June 20, 2023</span>
                                <span className="text-gray-400 text-xs">Nebraska League</span>
                            </div>
                            <Image src="/m2.svg" alt="Eagles" width={60} height={80} className="sm:w-[92px] sm:h-[128px]" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Last Matches */}
            <section className="flex flex-col-reverse lg:flex-row lg:justify-center lg:items-center gap-8 px-4 lg:px-0 mt-8">
                {/* Cards */}
                <div className="flex flex-col sm:flex-row lg:flex-row gap-6 flex-wrap justify-center">
                    {/* Card 1 */}
                    <div className="bg-white rounded-md shadow-lg px-6 py-4 w-full sm:w-[444px] flex justify-center items-center">
                        <Image src="/m4.svg" alt="Team A" width={60} height={60} />
                        <div className="flex flex-col items-center mx-4">
                            <span className="text-gray-700 font-semibold text-base">U-13 BOYS</span>
                            <span className="text-[#C5A464] font-bold text-3xl">1-9</span>
                            <span className="text-gray-500 text-xs mt-2">Monday, June 20, 2023</span>
                            <span className="text-gray-400 text-xs">Nebraska League</span>
                        </div>
                        <Image src="/m2.svg" alt="Eagles" width={40} height={60} />
                    </div>
                    {/* Card 2 */}
                    <div className="bg-white rounded-md shadow-lg px-6 py-4 w-full sm:w-[444px] flex justify-center items-center">
                        <Image src="/m1.svg" alt="Team A" width={60} height={60} />
                        <div className="flex flex-col items-center mx-4">
                            <span className="text-gray-700 font-semibold text-base">U-13 BOYS</span>
                            <span className="text-[#C5A464] font-bold text-3xl">1-9</span>
                            <span className="text-gray-500 text-xs mt-2">Monday, June 20, 2023</span>
                            <span className="text-gray-400 text-xs">Nebraska League</span>
                        </div>
                        <Image src="/m2.svg" alt="Eagles" width={40} height={60} />
                    </div>
                    {/* Card 3 */}
                    <div className="bg-white rounded-md shadow-lg px-6 py-4 w-full sm:w-[444px] flex justify-center items-center">
                        <Image src="/m5.svg" alt="Team A" width={60} height={60} />
                        <div className="flex flex-col items-center mx-4">
                            <span className="text-gray-700 font-semibold text-base">U-13 BOYS</span>
                            <span className="text-[#C5A464] font-bold text-3xl">1-9</span>
                            <span className="text-gray-500 text-xs mt-2">Monday, June 20, 2023</span>
                            <span className="text-gray-400 text-xs">Nebraska League</span>
                        </div>
                        <Image src="/m2.svg" alt="Eagles" width={40} height={60} />
                    </div>
                </div>
                {/* Heading */}
                <div className="text-center lg:text-left">
                    <span className="text-[#C5A464] font-semibold text-xl sm:text-sm block">RESULTS</span>
                    <span className="text-[#000] text-3xl sm:text-5xl">THE LAST MATCH</span>
                </div>
            </section>
        </section>
    )
}
