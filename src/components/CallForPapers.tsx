import Image from 'next/image';

export default function CallForPapers() {
    return (
        <section className="container mx-auto px-4 md:px-8 pb-32">
            <div className="relative w-full rounded-[40px] overflow-hidden shadow-sm">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/hero-content-bg.png"
                        alt=""
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="flex flex-col lg:flex-row items-center relative z-10 p-8 lg:p-0">
                    {/* Left Side: Collage Image */}
                    <div className="w-full lg:w-[40%] flex justify-start lg:pl-10">
                        {/* Using the copied 'call-left.png' which is 'Mask group.png' (600KB). 
                         This is likely the collage of tilted cards. */}
                        <div className="relative w-[300px] md:w-[400px] aspect-square">
                            <Image
                                src="/assets/magazines-collage.jpg"
                                alt="Topics Collage"
                                fill
                                className="object-contain scale-110 lg:scale-125 origin-center"
                            />
                        </div>
                    </div>

                    {/* Center: Content */}
                    <div className="w-full lg:w-[35%] flex flex-col items-center text-center pt-8 pb-8 lg:py-16 px-4">
                        {/* Megaphone Icon */}
                        <div className="mb-2 w-10 h-10 relative">
                            {/* 'promotion.png' */}
                            <Image src="/assets/megaphone.png" alt="Call" fill className="object-contain" />
                        </div>

                        <span className="text-gray-500 font-medium text-[15px] mb-2">Makale Çağrısı</span>
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark-blue mb-6 leading-tight">
                            Türkiye Ulusal Dijital Veri ve Altyapıları
                        </h2>
                        <p className="text-gray-600 text-[13px] md:text-[14px] leading-relaxed mb-8 opacity-90 max-w-[400px]">
                            Bu dosya kapsamında; ulusal ölçekte dijital veri yönetimi, kamu ve özel sektörde teknoloji altyapıları, yapay zek&acirc; uygulamaları, büyük veri analitiği, siber güvenlik, akıllı sistemler ve dijital dönüşüm odaklı özgün, güncel ve disiplinlerarası akademik çalışmalar değerlendirilecektir.
                        </p>

                        <button className="bg-brand-red text-white pl-8 pr-6 py-3.5 rounded-full font-bold text-sm flex items-center gap-4 hover:bg-[#b00a10] transition-colors shadow-lg shadow-brand-red/30 group">
                            Makale Gönder
                            <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
                                <Image src="/assets/arrow-right.png" alt="" width={12} height={12} className="brightness-0 invert min-w-[12px]" />
                            </div>
                        </button>
                    </div>

                    {/* Right Side: Poster Image */}
                    <div className="w-full lg:w-[25%] flex justify-center lg:justify-end pr-0 lg:pr-10 relative">
                        {/* The poster seems to stick out or be large. 
                        Usage of 'call-right.png' or 'call-bg-image.png' (Frame 23404) if that one is the poster.
                        Let's try call-right.png first. 
                        Wait, looking at the layout, the Right side image is TALL.
                    */}
                        <div className="relative w-[220px] md:w-[260px] aspect-[0.7] shadow-2xl rounded-lg transform lg:translate-y-6">
                            <Image
                                src="/assets/call-right.png"
                                alt="Call for Papers Poster"
                                fill
                                className="object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>

                {/* If Frame 23404 was actually a background decoration, we could layer it. 
                But clean gradient and images is safer for responsiveness. */}
            </div>
        </section>
    );
}
