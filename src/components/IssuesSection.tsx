import Image from 'next/image';
import IssueCard from './IssueCard';
import Link from 'next/link';

export default function IssuesSection() {
    const issues = [
        {
            id: 1,
            title: "Teknoloji ve Dijital Dergisi",
            volume: "1",
            issue: "1",
            date: "Aralık 2022",
            coverImage: "/assets/card-cover-1.png",
            isNew: true,
            isLastIssue: false,
        },
        {
            id: 2,
            title: "Teknoloji ve Dijital Dergisi",
            volume: "1",
            issue: "1",
            date: "Aralık 2022",
            coverImage: "/assets/card-cover-1.png",
            isNew: true,
            isLastIssue: false,
        },
        {
            id: 3,
            title: "Teknoloji ve Dijital Dergisi",
            volume: "1",
            issue: "1",
            date: "Aralık 2022",
            coverImage: "/assets/card-cover-1.png",
            isNew: true,
            isLastIssue: true, // Marked mainly for UI demo matching the design (3rd card has red ribbon)
        }
    ];

    return (
        <section className="container mx-auto px-4 md:px-8 pb-32">
            {/* Section Header */}
            <div className="flex items-end justify-between mb-10">
                <div>
                    <span className="text-gray-500 font-medium text-[15px] block mb-1">Sayılar</span>
                    <div className="flex items-center gap-4">
                        <h2 className="text-3xl font-bold text-brand-dark-blue">Dergiler</h2>
                        {/* Navigation Arrows */}
                        <div className="flex items-center gap-2 ml-4">
                            <button className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                                <Image src="/assets/nav-left.png" alt="Previous" width={16} height={16} className="opacity-60" />
                            </button>
                            <button className="w-9 h-9 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                                <Image src="/assets/nav-right.png" alt="Next" width={16} height={16} className="text-brand-blue" />
                            </button>
                        </div>
                    </div>
                </div>

                <Link href="#" className="border border-gray-300 rounded-full pl-6 pr-4 py-2.5 flex items-center gap-3 text-xs font-semibold text-gray-700 hover:border-brand-blue hover:text-brand-blue transition-colors group">
                    Tümünü Görüntüle
                    <Image src="/assets/arrow-right.png" alt="" width={10} height={10} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </Link>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {issues.map((issue) => (
                    <IssueCard
                        key={issue.id}
                        {...issue}
                    />
                ))}
            </div>
        </section>
    );
}
