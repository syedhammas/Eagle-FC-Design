import React from 'react';

export default function PlaySection() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-[url('/background.png')] bg-cover bg-no-repeat bg-center min-h-screen relative flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-16">
                <div className='sm:p-12 lg:p-12'>
                    {/* Left Text */}
                    <div className="text-left">
                        <h2 className="text-[#C5A464] text-[80px] sm:text-[120px] lg:text-[150px] font-bold leading-tight">
                            TRAIN<br />LIKE AN<br />EAGLE
                        </h2>
                    </div>
                    {/* Right Text */}
                    <div className="mt-80 mb-10 sm:mt-[-60px] lg:mt-[-10px] text-right">
                        <h2 className="text-white text-[80px] sm:text-[120px] lg:text-[150px] font-bold leading-tight">
                            PLAY<br />LIKE AN<br />EAGLE
                        </h2>
                    </div>
                </div>
            </section>

            {/* Programs Section */}
            <div className="bg-gray-100 sm:bg-[url('/box-bg.png')] bg-contain bg-no-repeat flex flex-col justify-center items-center py-36 px-4 sm:px-6 lg:px-8">

                {/* Section Club */}
                <section className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-[#C5A464] mb-4">
                        WE ARE A CLUB FOR EVERYONE
                    </h1>
                    <p className="text-lg sm:text-xl text-[#000000] max-w-3xl mx-auto">
                        Our academy provides a positive learning environment for boys and girls across a wide variety of ages and skill levels
                    </p>
                </section>

                {/* Training Programs Heading */}
                <h2 className="text-2xl sm:text-4xl font-bold text-[#091524] mb-8 sm:mb-12 uppercase tracking-wide">
                    TRAINING PROGRAMS
                </h2>

                {/* Cards Container */}
                <section className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-10 w-full max-w-6xl">

                    {/* EFC Academy card */}
                    <div className="p-6 w-full lg:w-1/2 flex flex-col md:flex-row items-center ">
                        <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-auto  flex items-center justify-center mb-6 md:mb-0 md:mr-6 overflow-hidden">
                            <img
                                src="/box1.png"
                                alt="EFC Academy"
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <div className="w-full md:w-1/2 text-center md:text-left">
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#1E1E1E] mb-2">
                                EFC ACADEMY
                            </h3>
                            <p className="text-[#C5A464] font-medium mb-2">
                                Recommended Ages
                            </p>
                            <p className="text-lg sm:text-xl text-[#C5A464] font-medium mb-2">
                                5 - 11
                            </p>
                            <p className="text-[#1E1E1E] leading-relaxed">
                                Eagles FC Academy provides an opportunity for children born in the U5 to U10 range to experience a structured training regimen and a competitive environment.
                            </p>
                        </div>
                    </div>

                    {/* EFC Competitive card */}
                    <div className="p-6 w-full lg:w-1/2 flex flex-col md:flex-row items-center">
                        <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-auto flex items-center justify-center mb-6 md:mb-0 md:mr-6 overflow-hidden">
                            <img
                                src="/box2.png"
                                alt="EFC Competitive"
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <div className="w-full md:w-1/2 text-center md:text-left">
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#091524] mb-2">
                                EFC COMPETITIVE
                            </h3>
                            <p className="text-[#C5A464] font-medium mb-2">
                                Recommended Ages
                            </p>
                            <p className="text-lg sm:text-xl text-[#C5A464] font-medium mb-2">
                                10 - 18
                            </p>
                            <p className="text-[#1E1E1E] leading-relaxed">
                                Select teams are offered for ages U10 to U18 who wish to develop their soccer skills and knowledge in a structured environment with a professional trainer.
                            </p>
                        </div>
                    </div>

                </section>
            </div>
        </>
    );
}
