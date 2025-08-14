import React from 'react'

export default function Sponser() {
    return (
        <div className="w-full py-30 flex flex-col items-center">
            {/* Top horizontal line */}
            <div className="flex flex-row justify-between items-center w-[70%] mb-8 max-md:w-[90%] max-sm:flex-col max-sm:gap-4">
                <div className="w-[90%] border-t border-gray-400 mb-8 max-sm:mb-0"></div>
                <h2 className="text-center text-[#091524] w-[50%] font-semibold text-2xl tracking-wide mb-10 max-sm:mb-0 max-sm:w-full">
                    SPONSORS
                </h2>
                <div className="w-[90%] border-t border-gray-400 mb-8 max-sm:mb-0"></div>
            </div>

            {/* Sponsors Logos */}
            <div className="flex flex-wrap justify-center p-10 items-center gap-x-25 gap-y-12 mb-10 max-sm:p-4 max-sm:gap-x-6 max-sm:gap-y-8">
                <img src="/tecate.svg" alt="Sponsor 1" className="h-[32px] object-contain" />
                <img src="/caliente.svg" alt="Sponsor 2" className="h-[56px] object-contain" />
                <img src="/akron.svg" alt="Sponsor 3" className="h-[35px] object-contain" />
                <img src="/puma.svg" alt="Sponsor 4" className="h-[85px] object-contain" />
                <img src="/coca-cola.svg" alt="Sponsor 5" className="h-[50px] object-contain" />
                <img src="/sello-rojo.svg" alt="Sponsor 6" className="h-[100px] object-contain" />
                <img src="/gnp.svg" alt="Sponsor 7" className="h-[54px] object-contain" />
                <img src="/omnilife2.svg" alt="Sponsor 8" className="h-[33px] object-contain" />
                <img src="/powerade.svg" alt="Sponsor 9" className="h-[30px] object-contain" />
                <img src="/volaris-logo.svg" alt="Sponsor 10" className="h-[22px] object-contain" />
                <img src="/fondea.svg" alt="Sponsor 11" className="h-[52px] object-contain" />
            </div>

            {/* Bottom horizontal line */}
            <div className="w-[90%] border-t border-gray-400"></div>
        </div>
    )
}
