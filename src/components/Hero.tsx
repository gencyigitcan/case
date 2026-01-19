import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative w-full bg-brand-dark-blue z-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                    src="/assets/hero-bg.png"
                    alt="Background"
                    fill
                    className="object-cover object-top opacity-100"
                    priority
                />
                {/* Optional overlay to ensure text readability if image is too bright, though checking assets it seems pre-darkened */}
                <div className="absolute inset-0 bg-brand-dark-blue/20 mix-blend-multiply"></div>
            </div>

            <div className="container mx-auto relative z-10 px-4 md:px-8 py-20 lg:py-24 flex flex-col lg:flex-row items-center">
                {/* Left Content */}
                {/* Adjusting margin-left to align with the design's heavy left visual weight */}
                <div className="w-full lg:w-[55%] text-white pt-10 lg:pl-16">
                    <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.15] mb-6 tracking-tight">
                        Profuture Teknoloji Dergisi <br />
                        Son Sayı Yayında
                    </h1>
                    <p className="text-gray-200 mb-8 max-w-[540px] leading-relaxed text-sm md:text-base opacity-90 font-light">
                        Profuture teknoloji mekanizmaları değişikliği alanlarında özgün akademik çalışmalar içeren yeni sayıya şimdi erişin.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 lg:gap-10 text-sm mb-12 font-medium text-white/90">
                        <div className="flex items-center gap-2.5">
                            <Image src="/assets/volume-icon.png" alt="" width={18} height={18} className="brightness-0 invert" />
                            <span>Cilt: <span className="font-bold">2</span></span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Image src="/assets/issue-icon.png" alt="" width={18} height={18} className="brightness-0 invert" />
                            <span>Sayı: <span className="font-bold">7</span></span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Image src="/assets/calendar-icon.png" alt="" width={18} height={18} className="brightness-0 invert" />
                            <span>Haziran 2025</span>
                        </div>
                    </div>

                    <button className="bg-brand-blue hover:bg-[#354ea3] text-white pl-8 pr-6 py-4 rounded-full font-semibold flex items-center gap-4 transition-all shadow-xl shadow-brand-blue/30 group text-sm">
                        Dergiyi Görüntüle
                        <div className="w-6 h-6 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                            <Image src="/assets/arrow-right.png" alt="" width={14} height={14} className="brightness-0 invert" />
                        </div>
                    </button>
                </div>

                {/* Right Content - Magazine Cover */}
                <div className="w-full lg:w-[45%] relative flex justify-center lg:justify-end mt-16 lg:mt-10 perspective-1000 mb-[-120px] lg:mb-[-300px]">
                    <div className="relative w-[300px] md:w-[400px] lg:w-[500px] aspect-[0.75] transform rotate-y-6 rotate-z-2 hover:rotate-0 transition-transform duration-700 ease-out origin-bottom-right">
                        <Image
                            src="/assets/magazine-cover.png"
                            alt="Profuture Magazine Cover"
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
