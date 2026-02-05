import Link from "next/link";
import Image from "next/image";
import { brandConfig } from "../config/brand";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
    return (
        <section id="aboutus" className="pt-24 md:pt-28 pb-16 md:pb-24 relative overflow-hidden bg-white scroll-mt-20">
            <div className="container mx-auto px-6">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto mb-16 md:mb-24">
                    {brandConfig.hero?.cards.map((card, idx) => {
                        const isPurple = card.color === 'purple';
                        return (
                            <div
                                key={idx}
                                className={`
                                    rounded-[2.5rem] p-8 md:p-12 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]
                                    flex flex-col h-full items-start relative overflow-hidden group
                                    ${isPurple ? 'bg-purple-50/50 border border-purple-200' : 'bg-cyan-50/50 border border-cyan-200'}
                                `}
                            >
                                <div className={`
                                    absolute w-[120%] h-[120%] blur-3xl opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none
                                    ${isPurple
                                        ? 'bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-200/50 via-transparent to-transparent -top-[20%] -right-[20%]'
                                        : 'bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-200/50 via-transparent to-transparent -bottom-[20%] -left-[20%]'}
                                `} />

                                <div className="relative z-10 flex flex-col h-full items-start w-full focus-within:outline-none">
                                    <h2 className="text-2xl md:text-4xl font-normal text-slate-900 mb-4 tracking-tight">
                                        {card.title}
                                    </h2>
                                    <p className="text-base md:text-xl text-slate-600 mb-8 md:mb-10 max-w-md leading-relaxed flex-grow">
                                        {card.subtitle}
                                    </p>

                                    <Link
                                        href={card.href}
                                        className={`
                                            inline-flex items-center gap-2 text-base md:text-lg px-6 py-3 md:py-4 rounded-[1rem] transition-all mt-auto w-full sm:w-auto justify-center sm:justify-start
                                            ${isPurple
                                                ? 'text-purple-700 bg-purple-100/80 hover:bg-purple-200 hover:shadow-lg hover:shadow-purple-200/50'
                                                : 'text-cyan-700 bg-cyan-100/80 hover:bg-cyan-200 hover:shadow-lg hover:shadow-cyan-200/50'}
                                        `}
                                    >
                                        <span className="font-normal">{card.linkText}</span>
                                        <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </Link>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {brandConfig.hero?.newRelease && (
                    <div className="relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-[#1e1919] text-white min-h-[500px] md:min-h-[550px] flex items-center shadow-2xl">
                        <div className="absolute inset-0 z-0">
                            <Image
                                src={brandConfig.hero.newRelease.image}
                                alt="Hero Background"
                                fill
                                className="object-cover opacity-50"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#1e1919] via-[#1e1919]/70 to-[#1e1919]/30" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1e1919] via-transparent to-transparent hidden md:block" />
                        </div>

                        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12 p-8 md:p-14 lg:p-20">

                            <div className="hidden lg:flex flex-col gap-6 scale-90 xl:scale-95 opacity-80">
                                {brandConfig.hero.newRelease.decorative.map((item, idx) => (
                                    <div key={idx} className={`bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 w-80 transform ${idx === 0 ? '-translate-x-4' : 'translate-x-8'}`}>
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded uppercase tracking-tighter">{item.date}</span>
                                            <span className="text-[10px] bg-blue-500/30 text-blue-200 px-2 py-0.5 rounded uppercase font-bold">{item.label}</span>
                                        </div>
                                        <div className="h-4 w-3/4 bg-white/15 rounded mb-3"></div>
                                        <div className="h-3 w-1/2 bg-white/5 rounded"></div>
                                    </div>
                                ))}
                            </div>

                            <div className="max-w-2xl">
                                <div className="inline-block bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-md text-[10px] font-bold tracking-[0.2em] mb-8 uppercase text-white/80">
                                    {brandConfig.hero.newRelease.badge}
                                </div>

                                <h1 className="text-2xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight md:leading-[1.1] tracking-tight">
                                    {brandConfig.hero.newRelease.title}
                                </h1>

                                <p className="text-lg text-gray-400 mb-10 md:mb-12 leading-relaxed font-light max-w-xl">
                                    {brandConfig.hero.newRelease.description}
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href={brandConfig.hero.newRelease.ctaPrimary.href} className="group flex items-center justify-between bg-white text-black hover:bg-white/90 transition-all rounded-xl px-7 py-4 min-w-full sm:min-w-[200px]">
                                        <span className=" text-lg">{brandConfig.hero.newRelease.ctaPrimary.text}</span>
                                        <ArrowUpRight className="w-5 h-5 ml-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </Link>

                                    <Link href={brandConfig.hero.newRelease.ctaSecondary.href} className="group flex items-center justify-between border border-white/20 bg-white/5 hover:bg-white/10 transition-all rounded-xl px-7 py-4 min-w-full sm:min-w-[200px]">
                                        <span className=" text-lg">{brandConfig.hero.newRelease.ctaSecondary.text}</span>
                                        <ArrowUpRight className="w-5 h-5 ml-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
