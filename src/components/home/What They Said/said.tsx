import React from 'react'

export default function said() {
    return (
        <div className="relative flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-cover bg-no-repeat" style={{ backgroundImage: "url('/said-bg.png')" }}>
            {/* Overlay for color + opacity */}
            <div className="absolute inset-0 bg-[#111111]" style={{ opacity: 0.93 }}></div>
            {/* Content above overlay */}
            <div className="relative w-full flex flex-col items-center">
                <section className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-[#C5A464] mb-4 rounded-lg p-2">
                        WHAT THEY SAID
                    </h1>
                </section>

                <section className="flex flex-col lg:flex-row mt-[-50] mb-5 justify-center items-center lg:items-start gap-8 w-full max-w-5xl">
                    {/* Testimonial Card 1 */}
                    <div className="bg-transparent border border-gray-600 rounded-xl p-8 w-full lg:w-1/2 flex flex-col transform transition-transform duration-300 hover:scale-105">
                        <div className="text-[#C5A464] text-6xl font-serif leading-none mb-4">
                            &ldquo;
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                        </p>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-gray-400 rounded-full mr-4 flex-shrink-0">
                                <img
                                    src="https://placehold.co/48x48/cccccc/000000?text=👤"
                                    alt="Avatar Placeholder"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </div>
                            <div>
                                <p className="text-[#C5A464] font-semibold">Ahmad Metronom</p>
                                <p className="text-gray-400 text-sm">Professional player</p>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Card 2 */}
                    <div className="bg-transparent border border-gray-600 rounded-xl p-8 w-full lg:w-1/2 flex flex-col transform transition-transform duration-300 hover:scale-105">
                        <div className="text-[#C5A464] text-6xl font-serif leading-none mb-4">
                            &ldquo;
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                        </p>
                        <div className="flex items-center">
                            <div className="w-12 h-12 bg-gray-400 rounded-full mr-4 flex-shrink-0">
                                <img
                                    src="https://placehold.co/48x48/cccccc/000000?text=👤"
                                    alt="Avatar Placeholder"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </div>
                            <div>
                                <p className="text-[#C5A464] font-semibold">Masud Coip</p>
                                <p className="text-gray-400 text-sm">Professional player</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}
