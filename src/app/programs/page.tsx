import React from 'react'
import Navbar from '@/components/home/Navbar/navbar'
import Image from 'next/image'
import Sponser from '@/components/home/Sponsers/sponser'
import Footer from '@/components/home/footer/footer'

export default function page() {
    return (
        <>
            <Navbar />
            <div className="bg-white">
                <div
                    className="relative bg-[#1E1E1E] h-[250px] sm:h-[320px] md:h-[400px] bg-cover bg-no-repeat"
                    style={{ backgroundImage: "url('/news-bg.png')" }}
                >
                    {/* Overlay only on image */}
                    <div className="absolute inset-0 bg-black opacity-85"></div>

                    {/* Content above overlay */}
                    <div className="relative z-10 flex flex-col justify-center h-full px-6 sm:px-12 md:ml-48">
                        <h5 className="text-2xl sm:text-3xl md:text-[38px] sm:leading-25 text-white font-extrabold mb-2 sm:mb-4">
                            EAGLES FOOTBALL CLUB
                        </h5>
                        <h1 className="text-3xl sm:text-5xl md:text-[74px] font-extrabold text-[#C5A464] -mt-2 sm:-mt-4 md:-mt-12 mb-1 sm:mb-2">
                            PROGRAMS
                        </h1>
                        <p className="text-sm sm:text-base md:text-lg font-extrabold text-white -mt-1 sm:-mt-2">
                            Check out some of our different program levels
                        </p>
                    </div>
                </div>
            </div>


            {/* section 1 */}
            <section className="flex flex-col md:flex-row w-full bg-white justify-center mt-10 sm:mt-0 items-stretch">
                {/* Left Column: Text Content */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-16 flex flex-col relative justify-center">
                    <div>
                        {/* Logo + Title Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center">
                            <div className="flex justify-center sm:justify-start">
                                <Image
                                    src="/p-logo.svg"
                                    alt="Eagles Logo"
                                    width={140}
                                    height={146}
                                    className="w-[120px] sm:w-[140px] md:w-[166px]"
                                />
                            </div>
                            <div className="sm:ml-6 md:ml-12 sm:mt-0 mt-4 text-center sm:text-left">
                                <p className="text-2xl sm:text-3xl font-bold text-black uppercase mb-1 sm:mb-2">
                                    Programs
                                </p>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-extrabold text-[#C5A464] mb-4 leading-tight">
                                    JUNIOR ACADEMY
                                </h2>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm sm:text-base md:text-lg text-[#666666] mt-4 sm:mt-6 leading-relaxed sm:ml-0 md:ml-40">
                            Our first objective is player development, which guarantees the club's continued involvement in Grand Island youth development.                            <br /><br />
                            There are no "tryouts" for the Jr Academy program; all players between the ages of U5 and U10 are welcome to participate. All athletes will practice in small groups divided by age and skill level. There won't be any players "cut" from the team. Maximizing player development is the goal of the Jr. Academy Program. Each player will be given a challenge in a friendly, secure, and professional coaching atmosphere, allowing them to develop to their full potential. The development of skills and techniques is the main emphasis.                        </p>
                    </div>

                    {/* Decorative Image (hidden on small screens) */}
                    <div className="absolute left-0 bottom-[-60px] sm:bottom-[-100px] md:bottom-[-0px] hidden sm:block">
                        <Image
                            src="/p-mainbg.png"
                            alt="Decorative Background"
                            width={300}
                            height={90}
                            className="w-[200px] sm:w-[250px] md:w-[300px]"
                        />
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-auto">
                    <Image
                        src="/programs.png"
                        alt="Programs"
                        width={1160}
                        height={776}
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>



            {/* section 2 */}
            <section className="flex flex-col-reverse md:flex-row w-full bg-white justify-center mt-10 sm:mt-0 items-stretch">
                {/* Left Column: Image (will be second on mobile) */}
                <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-auto">
                    <Image
                        src="/programs.png"
                        alt="picture"
                        width={1160}
                        height={776}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Right Column: Text Content */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-16 flex flex-col bg-white sm:bg-black relative justify-center">
                    <div>
                        {/* Logo + Headings */}
                        <div className="flex flex-col sm:flex-row sm:items-center">
                            <div className="flex justify-center sm:justify-start">
                                <Image
                                    src="/p-logo.svg"
                                    alt="Eagles Logo"
                                    width={166}
                                    height={172}
                                    className="w-[120px] sm:w-[140px] md:w-[166px]"
                                />
                            </div>
                            <div className="mt-4 sm:mt-0 sm:ml-6 md:ml-12 text-center sm:text-left">
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-black uppercase mb-1 sm:mb-2">
                                    Programs
                                </p>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-extrabold text-[#C5A464] mb-4 leading-tight">
                                    COMPETITIVE DEVELOPMENT
                                </h2>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm sm:text-base md:text-lg text-[#666666] sm:text-white  mt-4 sm:mt-6 leading-relaxed sm:ml-0 md:ml-40">
                            Competitive Development is a competitive program that demands players to work hard and practice harder and offers a higher level of competition and commitment than our Junior Academy. This will be accomplished by offering a range of events as a supplement to their existing training and team environment. For those looking to advance their EFC, this program is for you.
                        </p>
                    </div>

                    {/* Decorative Image */}
                    <div className="absolute right-0 bottom-[-60px] sm:bottom-[-80px] md:bottom-[-0px] hidden sm:block">
                        <Image
                            src="/p-m-bg.png"
                            alt="picture"
                            width={300}
                            height={90}
                            className="w-[200px] sm:w-[250px] md:w-[300px]"
                        />
                    </div>
                </div>
            </section>




            {/* section 3 */}
            <section className="flex flex-col md:flex-row w-full bg-white justify-center mt-10 sm:mt-0 items-stretch">
                {/* Left Column: Text Content */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-16 flex flex-col relative justify-center">
                    <div>
                        {/* Logo + Title */}
                        <div className="flex flex-col sm:flex-row sm:items-center">
                            <div className="flex justify-center sm:justify-start">
                                <Image
                                    src="/p-logo.svg"
                                    alt="Eagles Logo"
                                    width={166}
                                    height={172}
                                    className="w-[120px] sm:w-[140px] md:w-[166px]"
                                />
                            </div>
                            <div className="sm:ml-6 md:ml-12 sm:mt-0 mt-4 text-center sm:text-left">
                                <p className="text-2xl sm:text-3xl font-bold text-[#000000] uppercase mb-1 sm:mb-2">
                                    Programs
                                </p>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-extrabold text-[#C5A464] mb-4 leading-tight">
                                    GOALKEEP ACADEMY
                                </h2>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm sm:text-base md:text-lg text-[#666666] mt-4 sm:mt-6 leading-relaxed sm:ml-0 md:ml-40">
                            Professional coaches who played and coached the goaltender position during their youth soccer careers are available to work with goalkeeper academy participants.
                            <br /><br />
                            We are excited to maintain providing a comprehensive goalie curriculum tailored to the individual requirements of our goalkeepers. The Goalkeeper Academy format is being modified to accommodate a range of age groups throughout the week. Each goaltender will receive more coaching time and benefit more from the training because it will enable us to tailor our lessons to better fit their age group.
                        </p>
                    </div>

                    {/* Decorative Image (hidden on small screens) */}
                    <div className="absolute left-0 bottom-[-60px] sm:bottom-[-80px] md:bottom-[-0px] hidden sm:block">
                        <Image
                            src="/p-mainbg.png"
                            alt="Decorative Background"
                            width={300}
                            height={90}
                            className="w-[200px] sm:w-[250px] md:w-[300px]"
                        />
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-auto">
                    <Image
                        src="/section-3.png"
                        alt="Programs"
                        width={1160}
                        height={776}
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            <Sponser />
            <Footer />



        </>
    )
}
