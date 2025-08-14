import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function WhyUsSection() {
    return (
        <>
            <div className="bg-white sm:px-5 mt-24">
                <section className="relative bg-[url('/whyusbg.png')] bg-cover bg-no-repeat text-white px-6 md:px-12 py-16 md:py-48 flex flex-col">
                    {/* Heading */}
                    <div className="mb-12 md:mb-16 md:text-left">
                        <span className="uppercase text-sm md:text-[15px] font-extrabold tracking-wide">
                            why us?
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mt-2 text-[#c8a25f] leading-tight">
                            This is why you should look<br className="hidden md:block" />no further...
                        </h2>
                    </div>

                    {/* Cards Grid */}
                    <div className="p-4 md:p-8">
                        {/* First Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {/* Card 1 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon1.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        Train and play under the unmatched and unique EAGLES FC style and philosophy.
                                    </span>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon2.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        Learn from a fantastic team of experienced coaches.
                                    </span>
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon3.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        Train and play under the unmatched and unique EAGLES FC style and philosophy.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Second Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Card 4 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon4.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        Play under our continued competition system throughout the year.
                                    </span>
                                </div>
                            </div>

                            {/* Card 5 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon5.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        We are all the same. No board, no politics, no hidden agendas – just world class development.
                                    </span>
                                </div>
                            </div>

                            {/* Card 6 */}
                            <div className="bg-[#FEFEFE] shadow-lg flex items-center p-4 rounded-lg">
                                <Image src="/icon6.svg" alt="icon" width={40} height={40} />
                                <div className="ml-4">
                                    <span className="block text-[#292A2B] text-sm md:text-[14px]">
                                        Learn to improve both as a soccer player and a person. Teamwork, drive, balance, respect, empathy, character, fair play, and integration with the Eagles fundamental basic principles both on and off the field. These guiding principles will be demanded of every player.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Bottom Section */}
            <div
                className="relative bg-cover bg-no-repeat"
                style={{ backgroundImage: "url('/register-sectionbg.png')" }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#c5a464] opacity-90"></div>

                <div className="relative mx-auto text-center px-6 py-16 md:py-32">
                    {/* Desktop Heading */}
                    <h2 className="hidden md:block text-2xl md:text-[42px] font-extrabold text-white leading-snug">
                        CHARACTER. PASSION. DEVELOPMENT. LEADERSHIP. PREPARATION.
                    </h2>

                    {/* Mobile Button */}
                    <Link
                        href="/register"
                        className="md:hidden tracking-[1px] inline-flex text-3xl items-center gap-2 text-white font-extrabold px-6 py-12"
                    >
                        REGISTER
                        <span className="text-xl">➜</span>
                    </Link>
                </div>
            </div>

        </>
    )
}
