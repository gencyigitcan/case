import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Image from "next/image";
import IssuesSection from "@/components/IssuesSection";
import CallForPapers from "@/components/CallForPapers";
import LatestArticles from "@/components/LatestArticles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Header />
      <Hero />

      {/* Content Section */}
      <section className="container mx-auto px-4 md:px-8 pt-32 lg:pt-40 pb-20 flex flex-col lg:flex-row relative z-10">
        <div className="w-full lg:w-[45%] lg:pl-16">
          <h3 className="text-gray-500 font-medium mb-3 text-[15px] tracking-wide">Dergi Amacı ve Kapsamı</h3>
          <h2 className="text-3xl md:text-[2rem] font-bold text-brand-blue mb-6 leading-tight">Profuture Teknoloji Dergisi</h2>
          <p className="text-gray-600 text-[15px] leading-8 mb-10 text-justify font-light opacity-90">
            Profuture Teknoloji Dergisi, 2022 yılında yayın hayatına başlayan; teknoloji,
            inovasyon, dijital dönüşüm ve geleceğin üretim modelleri ekseninde sosyal bilimler
            ile mühendislik ve fen bilimlerini bir araya getiren, uluslararası hakemli ve açık
            erişimli bir akademik yayındır.
          </p>

          <button className="border border-gray-300 rounded-full pl-8 pr-6 py-3.5 flex items-center gap-4 text-sm font-semibold text-gray-700 hover:border-brand-blue hover:text-brand-blue transition-colors group">
            Detay
            <div className="w-5 h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
              <Image src="/assets/arrow-right.png" alt="" width={12} height={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        </div>
        {/* Right side is intentionally empty as the magazine cover from Hero overlaps here */}
        <div className="w-full lg:w-[55%]"></div>
      </section>

      <IssuesSection />

      <CallForPapers />

      <LatestArticles />

      <Footer />
    </main>
  );
}
