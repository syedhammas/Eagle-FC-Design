import React from 'react'

import Footer from '@/components/home/footer/footer';
import Navbar from '@/components/home/Navbar/navbar';

export default function News() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen z-0 sm:bg-[url('/news-main-bg.png')] bg-cover bg-no-repeat">
                <div
                    className="relative bg-[#1E1E1E] h-[300px] sm:h-[350px] md:h-[400px] bg-cover bg-no-repeat"
                    style={{ backgroundImage: "url('/news-bg.png')" }}
                >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black opacity-80"></div>

                    {/* Text content centered */}
                    <div className="relative z-10 flex flex-col md:items-start justify-center h-full px-6 sm:px-10 md:ml-36">
                        <h5 className="text-2xl sm:text-[30px] text-white font-extrabold mb-2 sm:mb-4">
                            EAGLES FOOTBALL CLUB
                        </h5>
                        <h1 className="text-4xl sm:text-5xl md:text-[60px] font-extrabold text-[#C5A464]">
                            NEWS
                        </h1>
                        <p className="text-base sm:text-lg font-extrabold text-white mt-2">
                            ONE SPORT. ONE CLUB
                        </p>
                    </div>
                </div>
            </div>
            <Footer />

        </>
    );
}