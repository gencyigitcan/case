import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    return (
        <header className="w-full font-sans shadow-sm relative z-50 bg-brand-blue">
            <div className="flex h-[130px]">
                {/* Left Side: Logo Container - Brand Blue */}
                {/* Visual Logic: This area connects seamlessly with the 'gap' created by the rounded Nav bar */}
                <div className="w-[300px] lg:w-[320px] shrink-0 relative z-20 flex items-center justify-center">
                    {/* Background Shape */}
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            src="/assets/logo-bg-shape.png"
                            alt=""
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <Link href="/" className="relative w-[200px] h-[70px] z-10">
                        <Image
                            src="/assets/logo-white.png"
                            alt="Profuture"
                            fill
                            className="object-contain"
                        />
                    </Link>
                </div>

                {/* Right Side: Content Columns */}
                {/* We use bg-brand-blue here too so the rounded corner hole shows blue */}
                <div className="flex-1 flex flex-col min-w-0 bg-brand-blue">

                    {/* Top Bar: Dark Blue, Email & ISSN Info */}
                    <div className="h-[45px] bg-brand-dark-blue flex items-center justify-between px-6 lg:px-10 text-white text-[12px] font-light">
                        {/* Left aligned email in top bar */}
                        <div className="flex items-center gap-2">
                            <div className="w-[14px] h-[14px] relative opacity-90">
                                <Image src="/assets/email-icon.png" alt="Email" fill className="object-contain invert brightness-0" />
                            </div>
                            <span>profuture@gmail.com</span>
                        </div>

                        {/* Right aligned Info */}
                        <div className="hidden lg:flex items-center gap-6 tracking-wide">
                            <span>ISSN: <span className="font-bold">345-255</span></span>
                            <span>Başlangıç: <span className="font-bold">2025</span></span>
                            <span>Periyot: <span className="font-bold">Yılda 2 Sayı</span></span>
                        </div>
                    </div>

                    {/* Bottom Bar: Navbar & Buttons - White with Rounded Top Left */}
                    <div className="flex-1 bg-white rounded-tl-[80px] flex items-center justify-between px-6 lg:px-10 pr-6 lg:pr-12 relative overflow-hidden">

                        {/* Navigation Links */}
                        <nav className="flex items-center gap-6 xl:gap-8 overflow-x-auto no-scrollbar mask-gradient pl-4 lg:pl-6">
                            <Link href="/" className="hover:opacity-70 transition-opacity shrink-0">
                                <Image src="/assets/home-icon.png" alt="Home" width={22} height={22} className="" />
                            </Link>

                            <div className="hidden lg:flex items-center gap-5 text-[13px] xl:text-[14px] font-medium text-gray-700 whitespace-nowrap">
                                <Link href="#" className="hover:text-brand-blue transition-colors">Amaç ve Kapsam</Link>
                                <Link href="#" className="hover:text-brand-blue transition-colors">Etik İlkeler ve Yayın Politikası</Link>
                                <Link href="#" className="hover:text-brand-blue transition-colors">Makale Çağrıları</Link>
                                <Link href="#" className="hover:text-brand-blue transition-colors">Sayılar</Link>
                                <Link href="#" className="hover:text-brand-blue transition-colors">İletişim</Link>
                            </div>
                        </nav>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 shrink-0 ml-4">
                            <button className="flex items-center gap-2 bg-brand-blue text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
                                <div className="w-4 h-4 relative">
                                    <Image src="/assets/dergi-kurulu-icon.png" alt="" fill className="object-contain" />
                                </div>
                                <span className="whitespace-nowrap">Dergi Kurulu</span>
                            </button>
                            <button className="flex items-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-brand-green/90 transition-colors shadow-lg shadow-brand-green/20">
                                <div className="w-4 h-4 relative">
                                    <Image src="/assets/yazar-rehberi-icon.png" alt="" fill className="object-contain" />
                                </div>
                                <span className="whitespace-nowrap">Yazar Rehberi</span>
                            </button>
                            <button className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors group">
                                <Image src="/assets/search-icon.png" alt="Search" width={16} height={16} className="group-hover:scale-110 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
