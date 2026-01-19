import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="w-full">
            {/* Main Footer Content */}
            <div className="bg-[#151b2e] text-white py-16">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-4 items-start">

                        {/* Editor Column */}
                        <div className="flex items-start gap-4 flex-1">
                            <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                                {/* Using ID Card icon. If user provided colored one, we might need to filter it to white/gray if consistent with design.
                              Design shows white outlines. If png is black, invert it.
                          */}
                                <Image src="/assets/footer-editor.png" alt="" width={20} height={20} className="brightness-0 invert opacity-80" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-gray-400 text-xs mb-1">Dergi Editörü</span>
                                <span className="font-bold text-sm">Prof. Dr. Elif Başkaya Acar</span>
                                <a href="mailto:elif@gmail.com" className="text-brand-red text-xs mt-1 hover:underline">elif@gmail.com</a>
                            </div>
                        </div>

                        {/* Mail Column */}
                        <div className="flex items-start gap-4 flex-1">
                            <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                                <Image src="/assets/footer-mail.png" alt="" width={20} height={20} className="brightness-0 invert opacity-80" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-gray-400 text-xs mb-1">Mail Adresi</span>
                                <a href="mailto:profuture@gmail.com" className="font-bold text-sm hover:text-brand-red transition-colors">profuture@gmail.com</a>
                            </div>
                        </div>

                        {/* Address Column */}
                        <div className="flex items-start gap-4 flex-1">
                            <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                                <Image src="/assets/footer-location.png" alt="" width={20} height={20} className="brightness-0 invert opacity-80" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-gray-400 text-xs mb-1">Profuture Teknoloji Yayınevi</span>
                                <span className="font-medium text-sm text-gray-200 leading-snug w-[80%]">Ahmet Kemal Mahallesi 1245. Cadde No: 10 Çankaya/Ankara</span>
                            </div>
                        </div>

                    </div>

                    {/* Divider */}
                    <div className="w-full h-px bg-white/10 my-10"></div>

                    {/* Disclaimer Text */}
                    <div className="text-center px-4">
                        <p className="text-[10px] text-gray-400 italic leading-relaxed max-w-4xl mx-auto">
                            Bu sitede yer alan tüm yazılı, görsel ve uygulama içerikleri kaynak gösterilmeden kullanılamaz. Site içerisinde sunulan bilgiler yalnızca bilgilendirme amacıyla hazırlanmış olup, bu bilgilerin kullanımından doğabilecek her türlü sorumluluk kullanıcıya aittir. Siteye erişim sağlayan kullanıcılar, bu şartları okumuş, anlamış ve kabul etmiş sayılır.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-brand-red py-4 text-center">
                <span className="text-white text-[11px] font-medium">
                    Profuture Teknoloji - Tüm Hakları Saklıdır. © 2025
                </span>
            </div>
        </footer>
    );
}
