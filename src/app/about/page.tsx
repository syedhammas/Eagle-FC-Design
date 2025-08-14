import React from 'react'
import Navbar from '../../components/home/Navbar/navbar'
import Image from 'next/image'
import Sponser from '../../components/home/Sponsers/sponser'
import Footer from '../../components/home/footer/footer'



export default function about() {
    return (
        <>
            <Navbar />
            <div className="bg-white">
                <div
                    className="relative bg-[#1E1E1E] h-[250px] sm:h-[300px] md:h-[400px] bg-cover bg-no-repeat"
                    style={{ backgroundImage: "url('/news-bg.png')" }}
                >
                    {/* Overlay only on image */}
                    <div className="absolute inset-0 bg-black opacity-85"></div>

                    {/* Content above overlay */}
                    <div className="relative z-10 flex flex-col px-6 sm:px-12 md:ml-48 md:px-0 justify-center h-full">
                        <h5 className="text-[22px] sm:text-[28px] md:text-[38px] text-white font-extrabold mb-2 sm:mb-4">
                            EAGLES FOOTBALL CLUB
                        </h5>
                        <h1 className="text-[36px] sm:text-[50px] md:text-[74px] font-extrabold text-[#C5A464] -mt-2 sm:-mt-4 md:-mt-12 mb-2">
                            ABOUT
                        </h1>
                    </div>
                </div>
            </div>


            <section className="relative bg-white py-14 px-4 sm:py-16 sm:px-8 md:py-20 md:px-24">
                {/* Foreground text content */}
                <div className="relative max-w-6xl mx-auto text-left w-full bg-[url('/logo-1.svg')] bg-center bg-no-repeat bg-contain">
                    <h3 className="text-[#C5A464] text-lg sm:text-xl md:text-2xl font-extrabold mb-2">
                        EAGLES FOOTBALL CLUB
                    </h3>
                    <p className="text-[#1E1E1E] text-sm sm:text-base md:text-lg leading-relaxed mb-3">
                        EAGLES FOOTBALL CLUB is a not for profit premier soccer club which develops and trains youth soccer players, ages 5–19 in Grand Island, Nebraska.
                        Our mission is to develop people, to improve processes, and to optimize the player development environment in our community.
                    </p>

                    <h3 className="text-[#C5A464] text-lg sm:text-xl md:text-2xl font-extrabold uppercase mb-4">
                        CLUB MISSION
                    </h3>
                    <p className="text-[#1E1E1E] text-sm sm:text-base md:text-lg leading-relaxed mb-4">
                        We aim to be a model competitive soccer club for long-term player development and want to empower members of our club to contribute towards
                        creating a positive learning environment.
                    </p>
                    <p className="text-[#1E1E1E] text-sm sm:text-base md:text-lg leading-relaxed">
                        EFC will provide a holistic soccer experience for parents and players, which emphasizes the development of each individual to his or her
                        potential and helps parents make better choices about where their children should play.
                    </p>
                </div>

                {/* Background image positioned for responsiveness */}
                <div className="absolute left-0 bottom-0 w-[150px] sm:w-[200px] md:w-[300px]">
                    <Image
                        src="/p-mainbg.png"
                        alt="picture"
                        width={300}
                        height={90}
                        className="w-full h-auto"
                    />
                </div>
            </section>


            {/* section 2 */}

            <section className="relative text-white py-12 sm:py-16 md:py-20">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/our-p.png"
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black opacity-90" />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 md:px-8">
                    <h2 className="text-lg sm:text-xl md:text-2xl text-[#C5A464] font-extrabold mb-6">
                        OUR PHILOSOPHY
                    </h2>

                    {/* Paragraphs */}
                    <div className="space-y-4 text-sm sm:text-base text-white/90 leading-relaxed">
                        <p>
                            Develop The Player: We will always put the player first and develop them in the key components of the game. We will provide opportunities for all players to grow on the field.
                        </p>
                        <p>
                            Develop The Person: We will always strive to look at the bigger picture and create young people who have characteristics and traits to succeed away from the soccer field. We will value hard work, humility, integrity, respect, responsibility, and a growth mindset above all else.
                        </p>
                        <p>
                            Develop The Club: We will work together as coaches, players, and parents to create a club that we can be proud to be part of. On and off the field we will represent the club in the best possible way, striving to be people the local community can be proud of.
                        </p>
                        <p>
                            Develop the Future: We will create a pathway and future for our players to be successful in all walks of life. Ultimately we are creating a better future for our community!
                        </p>
                    </div>

                    {/* Boxes */}
                    <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-0 px-4 sm:px-0">
                        {[
                            { img: "character.svg", label: "CHARACTER" },
                            { img: "heart.svg", label: "PASSION" },
                            { img: "dot.svg", label: "PREPARATION" },
                            { img: "star.svg", label: "LEADERSHIP" },
                            { img: "search.svg", label: "DEVELOPMENT" },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="border border-white p-6 flex flex-col items-center justify-center min-h-[250px] sm:min-h-[280px] md:min-h-[336px]"
                            >
                                <img src={item.img} alt={item.label} className="mb-5 w-12 h-12 sm:w-14 sm:h-14" />
                                <p className="text-lg sm:text-xl font-extrabold tracking-wide">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* EFC BOARD OF DIRECTORS section 3 */}

            <section className="relative bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 md:px-24">
                {/* Title */}
                <div className="text-[#C5A464] text-center font-extrabold text-2xl sm:text-3xl md:text-4xl">
                    <h1>EFC BOARD OF DIRECTORS</h1>
                    <span className="block w-[100px] sm:w-[150px] h-[2px] bg-[#C5A464] mx-auto mt-3"></span>
                </div>

                {/* Cards */}
                <div className="text-white mt-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 place-items-center">
                        {[
                            { img: "/c1.png", name: "Brissa Borjas Esparza", role: "President" },
                            { img: "/c2.png", name: "Zachary Little Elk", role: "Vice-President" },
                            { img: "/c3.png", name: "Ana Hernandez", role: "Treasure" },
                            { img: "/c4.png", name: "Thania Vazquez", role: "Secretary" },
                        ].map((member, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl shadow-lg w-full max-w-[305px] bg-gray-900 border border-gray-700 overflow-hidden"
                            >
                                <div className="relative w-full aspect-[3/4]">
                                    <Image
                                        src={member.img}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="bg-black p-4 text-center">
                                    <h2 className="text-base sm:text-lg text-[#C5A464] font-semibold">
                                        {member.name}
                                    </h2>
                                    <p className="text-[#D9D9D9] text-sm sm:text-base">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* COACHING DIRECTORS section 4 */}

            <section className="relative bg-black px-4 sm:px-8 md:px-24 py-12 sm:py-16 md:py-20">
                {/* Title */}
                <div className="text-[#C5A464] text-center font-extrabold text-2xl sm:text-3xl md:text-4xl">
                    <h1>COACHING DIRECTORS</h1>
                    <span className="block w-[100px] sm:w-[150px] h-[2px] bg-[#C5A464] mx-auto mt-3"></span>
                </div>

                {/* Cards */}
                <div className="text-white mt-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 place-items-center">
                        {[
                            { img: "/cd-1.svg", name: "Brissa Borjas Esparza", role: "President" },
                            { img: "/cd-2.svg", name: "Zachary Little Elk", role: "Vice-President" },
                            { img: "/cd-3.svg", name: "Ana Hernandez", role: "Treasure" },
                        ].map((member, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-[#0C0C0E] shadow-lg w-full max-w-[305px] overflow-hidden"
                            >
                                <div className="relative w-full aspect-[3/4]">
                                    <Image
                                        src={member.img}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h2 className="text-base sm:text-lg text-[#C5A464] font-semibold">
                                        {member.name}
                                    </h2>
                                    <p className="text-[#D9D9D9] text-sm sm:text-base">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* TEAM REGISTRAR section 5 */}
            <section className="relative bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-24">
                {/* Title */}
                <div className="text-[#C5A464] text-center font-extrabold text-2xl sm:text-3xl md:text-4xl">
                    <h1>TEAM REGISTRAR</h1>
                    <span className="block w-[100px] sm:w-[150px] h-[2px] bg-[#C5A464] mx-auto mt-3"></span>
                </div>

                {/* Cards */}
                <div className="text-white mt-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 place-items-center">
                        {[
                            { img: "/cd-4.svg", name: "Brissa Borjas Esparza", role: "President" },
                            { img: "/c2.png", name: "Zachary Little Elk", role: "Vice-President" },
                            { img: "/c3.png", name: "Ana Hernandez", role: "Treasure" },
                            { img: "/c4.png", name: "Thania Vazquez", role: "Secretary" },
                        ].map((member, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl shadow-lg bg-black w-full max-w-[305px] overflow-hidden"
                            >
                                <div className="relative w-full aspect-[3/4]">
                                    <Image
                                        src={member.img}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h2 className="text-base sm:text-lg text-[#C5A464] font-semibold">
                                        {member.name}
                                    </h2>
                                    <p className="text-[#D9D9D9] text-sm sm:text-base">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Sponser />
            <Footer />

        </>
    )
}
