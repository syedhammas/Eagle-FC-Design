import Link from 'next/link'
import React from 'react'

export default function start() {
    return (
        <div className="relative flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('/journey-bg.png')" }}>
            {/* Overlay for white color with opacity */}
            <div className="absolute inset-0 bg-white opacity-75"></div>

            <div className="relative z-10 w-full flex flex-col items-center">
                <section className="mb-8">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#091524] mb-4 rounded-lg p-2">
                        START YOUR JOURNEY
                    </h1>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#091524] mb-4 rounded-lg p-2">
                        WITH US
                    </h1>
                </section>

                <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-10 rounded-lg p-2">
                    if you need to talk to a Eagles football Club representative, please feel free to
                    call us or shoot us an email via the contact form below.
                </p>

                {/* button */}
                <Link href="/contact">
                    <button className="bg-[#C5A464] hover:bg-[#B5943D] cursor-pointer text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-colors duration-300">
                        Get started
                    </button>
                </Link>
            </div>
        </div>
    )
}