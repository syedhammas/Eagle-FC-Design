import React from 'react'
import Navbar from '../../components/home/Navbar/navbar'
import Image from 'next/image'
import Sponser from '../../components/home/Sponsers/sponser'
import Footer from '../../components/home/footer/footer'

const teamData = [
    { name: 'Brissa Borjas Esparza', role: 'President', image: '/c1.png' },
    { name: 'Zachary Little Elk', role: 'Vice-President', image: '/c2.png' },
    { name: 'Ana Hernandez', role: 'Treasure', image: '/c3.png' },
    { name: 'Thania Vazquez', role: 'Secretary', image: '/c4.png' },
    { name: 'Brissa Borjas Esparza', role: 'President', image: '/c1.png' },
    { name: 'Zachary Little Elk', role: 'Vice-President', image: '/c2.png' },
    { name: 'Ana Hernandez', role: 'Treasure', image: '/c3.png' },
    { name: 'Thania Vazquez', role: 'Secretary', image: '/c4.png' },
]

export default function Coaches() {
    return (
        <>
            <Navbar />

            {/* Header Section */}
            <div
                className="relative bg-[#1E1E1E] h-[250px] sm:h-[300px] md:h-[400px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/news-bg.png')" }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black opacity-80"></div>

                {/* Text Content */}
                <div className="relative z-10 flex flex-col justify-center h-full px-6 sm:px-12 lg:px-48">
                    <h5 className="text-2xl sm:text-3xl md:text-[38px] text-white font-extrabold mb-2">
                        EAGLES FOOTBALL CLUB
                    </h5>
                    <h1 className="text-4xl sm:text-5xl md:text-[74px] font-extrabold text-[#C5A464]">
                        COACHES
                    </h1>
                </div>
            </div>

            {/* Coaches Grid */}
            <div className="bg-white text-white px-6 sm:px-12 md:px-24 py-16 sm:-mt-4 lg:mt-32">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 justify-items-center">
                    {teamData.map((member, index) => (
                        <div
                            key={index}
                            className="rounded-2xl shadow-lg w-full max-w-[305px] text-center border border-gray-700"
                        >
                            <div className="relative w-full h-72">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover rounded-t-xl"
                                />
                            </div>
                            <div className="bg-black rounded-b-xl p-4">
                                <h2 className="text-[16px] text-[#C5A464] font-semibold">{member.name}</h2>
                                <p className="text-[#D9D9D9] text-[14px]">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative Image */}
            <div className="w-full h-[200px] sm:h-[300px] md:h-[400px] relative -mt-12 sm:-mt-16 lg:-mt-20">
                <Image src="/c-d.png" alt="Background" fill className="object-cover" />
            </div>

            {/* Imported Section */}
            <Sponser />
            <Footer />

        </>
    )
}
