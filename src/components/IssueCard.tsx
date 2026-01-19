import Image from 'next/image';

interface IssueCardProps {
    coverImage: string;
    volume: string; // Cilt
    issue: string; // Sayı
    date: string;
    title: string;
    isNew?: boolean;
    isLastIssue?: boolean;
}

export default function IssueCard({ coverImage, volume, issue, date, title, isNew, isLastIssue }: IssueCardProps) {
    return (
        <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-100 relative group hover:shadow-lg transition-shadow duration-300 w-full max-w-[400px] flex flex-col h-full">
            {/* Header: Logo, 01 Box, PDF, Valid Badge */}
            <div className="flex justify-between items-start mb-4 h-8">
                {/* Logo & Decorative Box */}
                <div className="flex items-center gap-3">
                    <div className="relative w-[110px] h-[24px]">
                        <Image src="/assets/logo.png" alt="Profuture" fill className="object-contain object-left" />
                    </div>
                    <div className="bg-[#1e2f6f] text-white text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-sm">
                        01
                    </div>
                </div>

                {/* Right Top Icons */}
                <div className="flex items-center gap-3">
                    <div className="relative w-5 h-6 opacity-60">
                        {/* Placeholder for PDF icon if specific asset exists, otherwise generic file icon or similar. 
                             Using a generic known asset or svg if not available, but 'issue-icon' might be it or similar.
                             I will try to look for a better match or use issue-icon as placeholder.
                             The image has a PDF symbol. I'll use text-gray-400 for now if no specific icon.
                        */}
                        <svg className="w-full h-full text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    {isNew && (
                        <span className="bg-[#00BCD4] text-white text-[9px] font-bold px-3 py-1 rounded-full tracking-wide">YENİ</span>
                    )}
                </div>
            </div>

            {/* Separator Line */}
            <div className="w-full h-[1px] bg-gray-100 mb-5"></div>

            {/* Content Area */}
            <div className="flex flex-1 gap-5">
                {/* Left: Cover Image */}
                <div className="w-[140px] shrink-0 flex flex-col">
                    <div className="w-full aspect-[0.70] relative rounded-lg overflow-hidden shadow-sm">
                        <Image src={coverImage} alt={title} fill className="object-cover" />
                        {/* Footer on Image */}
                        <div className="absolute bottom-0 inset-x-0 bg-[#0f1738]/90 py-2 flex items-center justify-center">
                            <span className="text-[9px] text-white font-bold uppercase tracking-widest">DİJİTAL DÖNÜŞÜM</span>
                        </div>
                    </div>
                </div>

                {/* Right: Info */}
                <div className="flex-1 flex flex-col">
                    {/* Badge */}
                    <div className="mb-2">
                        <span className="inline-block bg-[#F3F6FF] text-[#4F6CCD] text-[10px] font-semibold px-2.5 py-1 rounded-md">
                            Dergi
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[#10183F] font-bold text-[16px] leading-[1.3] mb-4">
                        {title}
                    </h3>

                    {/* Metadata */}
                    <div className="flex flex-col gap-2 mb-auto">
                        <div className="flex items-center gap-4 text-[12px] text-gray-600">
                            <div className="flex items-center gap-1.5">
                                <span className="opacity-70"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg></span>
                                <span className="font-light">Cilt:</span>
                                <span className="font-bold text-gray-900">{volume}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="opacity-70"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg></span>
                                <span className="font-light">Sayı:</span>
                                <span className="font-bold text-gray-900">{issue}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-[12px] text-gray-600 mt-1">
                            <span className="opacity-70"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></span>
                            <span className="font-bold text-gray-900">{date}</span>
                        </div>
                    </div>

                    {/* Buttons - Pushed to bottom right area of this column */}
                    <div className="flex items-center gap-3 mt-6 self-end">
                        {/* View / Eye Button */}
                        <button className="w-10 h-10 rounded-full bg-[#1e2f6f] flex items-center justify-center hover:bg-[#152255] transition-colors shadow-lg shadow-brand-blue/20 group">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </button>

                        {/* Download Button */}
                        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 hover:text-gray-900">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </button>

                        {/* Arrow Button */}
                        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 hover:text-gray-900">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
