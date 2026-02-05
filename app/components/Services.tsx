'use client';
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brandConfig } from "../config/brand";
import { handleSmoothScroll } from "../../lib/smoothScroll";

const FeatureSection = ({
    id,
    badge,
    title,
    description,
    imageSrc,
    stats,
    linkText,
    reverse = false, themeColor = "purple"
}: { id?: string, badge: string, title: string, description: string, imageSrc: string, stats?: { value: string; label: string }[], linkText?: string, reverse?: boolean, themeColor: string }) => {

    const themes: Record<string, any> = {
        purple: {
            badge: "bg-purple-100 text-purple-700",
            iconBg: "bg-purple-100",
            iconText: "text-purple-700",
            hoverBg: "group-hover:bg-purple-600 group-hover:text-white",
            sectionBg: "bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-50/50 via-white to-white"
        },
        cyan: {
            badge: "bg-cyan-100 text-cyan-700",
            iconBg: "bg-cyan-100",
            iconText: "text-cyan-700",
            hoverBg: "group-hover:bg-cyan-600 group-hover:text-white",
            sectionBg: "bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-50/50 via-white to-white"
        }
    };

    const currentTheme = themes[themeColor] || themes.purple;
    return (
        <section id={id} className={`w-full py-20 md:py-32 overflow-hidden relative bg-slate-100 scroll-mt-20 ${currentTheme.sectionBg}`}>
            <div className="container mx-auto px-6">
                <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>


                    <div className="w-full lg:w-1/2 flex justify-center">
                        <div className="relative w-full max-w-xl aspect-[4/3] transform hover:scale-[1.02] transition-transform duration-700">
                            <Image
                                src={imageSrc}
                                alt={title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>


                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 border border-slate-200/50 ${currentTheme.badge}`}>
                            {badge}
                        </span>

                        <h2 className="text-3xl md:text-5xl font-medium text-slate-900 mb-8 leading-[1.15] tracking-tight">
                            {title}
                        </h2>

                        <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
                            {description}
                        </p>

                        {stats && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 w-full">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center hover:shadow-md transition-all duration-300">
                                        <span className="text-2xl font-normal text-slate-900">{stat.value}</span>
                                        <span className="text-[10px]  text-slate-400 mt-2  tracking-wider leading-tight">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <Link
                            href="#waitlist"
                            onClick={(e) => handleSmoothScroll(e, "#waitlist")}
                            className="group flex cursor-pointer items-center gap-4 text-slate-900 font-bold transition-all"
                        >
                            <span className="text-lg border-b-2 border-transparent group-hover:border-slate-900 pb-0.5 transition-all">
                                {linkText}
                            </span>
                            <div className={`p-2 rounded-lg transition-all duration-300 shadow-sm ${currentTheme.iconBg} ${currentTheme.iconText} ${currentTheme.hoverBg}`}>
                                <ArrowUpRight className="w-5 h-5" />
                            </div>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default function Services() {
    return (
        <main>
            {brandConfig.services.map((service, idx) => (
                <FeatureSection
                    key={idx}
                    id={service.id}
                    badge={service.badge}
                    title={service.title}
                    description={service.description}
                    imageSrc={service.imageSrc}
                    reverse={service.reverse}
                    linkText={service.linkText}
                    stats={service.stats}
                    themeColor={service.themeColor}
                />
            ))}
        </main>
    );
}
