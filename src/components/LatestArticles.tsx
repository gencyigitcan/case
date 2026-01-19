import Image from 'next/image';
import Link from 'next/link';

export default function LatestArticles() {
    const articles = [
        {
            id: 1,
            category: "İklim",
            type: "Araştırma Makalesi",
            title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
            pages: "12-28",
            authors: "Elif Başkaya Acar, Emre Taran, Halil Başar",
        },
        {
            id: 2,
            category: "İklim",
            type: "Araştırma Makalesi",
            title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
            pages: "12-28",
            authors: "Elif Başkaya Acar, Emre Taran, Halil Başar",
        },
        {
            id: 3,
            category: "İklim",
            type: "Araştırma Makalesi",
            title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
            pages: "12-28",
            authors: "Elif Başkaya Acar, Emre Taran, Halil Başar",
        },
        {
            id: 4,
            category: "İklim",
            type: "Araştırma Makalesi",
            title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
            pages: "12-28",
            authors: "Elif Başkaya Acar, Emre Taran, Halil Başar",
        }
    ];

    return (
        <section className="container mx-auto px-4 md:px-8 pb-32">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                {/* Left Column: Latest Issue Card */}
                <div className="w-full lg:w-[35%] shrink-0">
                    <div className="bg-white rounded-[30px] p-4 shadow-sm border border-[#ffe4e4] relative group hover:shadow-xl transition-shadow duration-300">
                        {/* Red Ribbon */}
                        <div className="absolute left-[-10px] top-[40%] z-30">
                            <div className="bg-brand-red text-white text-[12px] font-bold py-6 px-2 rounded-r-lg shadow-md writing-vertical-rl tracking-[0.2em] uppercase h-[120px] flex items-center justify-center relative">
                                Son Sayı
                                {/* Triangle fold */}
                                <div className="absolute top-full left-0 w-2.5 h-2.5 bg-[#9c0a0f] clip-path-polygon-[0_0,100%_0,100%_100%]"></div>
                            </div>
                        </div>

                        <div className="relative rounded-[20px] overflow-hidden bg-brand-dark-blue aspect-[0.72] w-full mb-4">
                            <div className="absolute top-4 right-4 z-20 flex flex-col items-end text-white">
                                <div className="text-[10px] opacity-80">8. SAYI</div>
                                <div className="text-[8px] opacity-60 italic">Makale Çağrısı</div>
                            </div>
                            {/* Reusing existing Magazine Cover */}
                            <Image
                                src="/assets/magazine-cover.png"
                                alt="Latest Issue"
                                fill
                                className="object-cover"
                            />
                            {/* Overlay Logo/Text if not in image (it is in image 'dergison 1.png') */}
                        </div>

                        <div className="flex items-center justify-between px-2 pb-2">
                            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                                <Image src="/assets/download-btn.png" alt="Download" width={16} height={16} />
                            </button>

                            <button className="bg-brand-blue text-white pl-6 pr-6 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
                                <Image src="/assets/eye-btn.png" alt="" width={16} height={16} className="brightness-0 invert" />
                                {/* The asset 'eye-btn.png' might be blue. If so brightness-0 invert makes it white. */}
                                Görüntüle
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Articles List */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <span className="text-gray-500 font-medium text-[15px] block">Profuture Teknoloji Dergisi</span>
                            <h2 className="text-2xl font-bold text-brand-red">Güncel Yazılar</h2>
                        </div>
                        <Link href="#" className="border border-gray-300 rounded-full pl-5 pr-3 py-2 flex items-center gap-2 text-[11px] font-semibold text-gray-700 hover:border-brand-blue hover:text-brand-blue transition-colors group">
                            Tümünü Görüntüle
                            <Image src="/assets/arrow-right.png" alt="" width={10} height={10} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        {articles.map((article) => (
                            <div key={article.id} className="bg-white border border-gray-100 rounded-[20px] p-5 flex flex-col lg:flex-row items-start lg:items-center gap-4 hover:shadow-md transition-shadow relative group">

                                {/* Icon */}
                                <div className="w-10 h-10 shrink-0 opacity-60">
                                    <Image src="/assets/article-icon.png" alt="PDF" width={40} height={40} className="object-contain" />
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-brand-blue/10 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded-md">
                                            {article.category}
                                        </span>
                                        <span className="bg-gray-100 text-gray-500 text-[10px] font-medium px-2 py-0.5 rounded-md">
                                            {article.type}
                                        </span>
                                    </div>
                                    <h3 className="text-brand-dark-blue font-bold text-[15px] leading-tight mb-3 truncate w-full">
                                        {article.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-500">
                                        <div className="flex items-center gap-1.5">
                                            {/* Page Icon */}
                                            <Image src="/assets/issue-icon.png" alt="" width={12} height={12} className="opacity-50" />
                                            <span>Sayfa: <span className="font-bold text-gray-700">{article.pages}</span></span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            {/* Author Icon */}
                                            <Image src="/assets/author-icon.png" alt="" width={12} height={12} className="opacity-50" />
                                            <span className="truncate max-w-[200px]">{article.authors}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 ml-auto mt-4 lg:mt-0 shrink-0">
                                    <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors" title="Citation">
                                        <div className="w-4 h-4 border border-gray-400 rounded-sm relative flex items-center justify-center">
                                            <span className="text-[8px] font-serif font-bold text-gray-500">“</span>
                                        </div>
                                    </button>
                                    <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                                        <Image src="/assets/download-btn.png" alt="Download" width={14} height={14} />
                                    </button>
                                    <button className="bg-brand-blue text-white pl-4 pr-4 py-2 rounded-full text-[11px] font-bold flex items-center gap-2 hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
                                        <div className="w-4 h-4 relative">
                                            <Image src="/assets/eye-btn.png" alt="" fill className="object-contain brightness-0 invert" />
                                        </div>
                                        Görüntüle
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
