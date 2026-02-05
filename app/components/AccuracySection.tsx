'use client';
import { brandConfig } from '../config/brand';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { handleSmoothScroll } from '../../lib/smoothScroll';

const AccuracySection = () => {
    const accuracyData = brandConfig.accuracy;
    const chartData = accuracyData.chart.map(item => ({
        ...item,
        name: item.isPrimary ? brandConfig.name : item.name,
        color: item.isPrimary ? 'bg-gradient-to-t from-cyan-400 to-blue-600' : 'bg-slate-700'
    }));

    return (
        <section className="relative w-full py-16 md:py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6 relative z-10 text-center">


                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-8">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                    {accuracyData.badge}
                </div>

                <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium text-slate-900 mb-6 tracking-tight">
                    {accuracyData.mainTitle}
                </h2>
                <p className="text-lg md:text-xl text-slate-500 mb-12 md:mb-20 max-w-2xl mx-auto font-normal">
                    {accuracyData.mainSubtitle}
                </p>

                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">

                    {/* FIXED CHART SECTION */}
                    <div className="bg-white p-6 md:p-12 rounded-[2rem] shadow-2xl shadow-slate-200/60 border border-slate-100 w-full max-w-2xl">
                        {/* The container below MUST have a fixed height (h-64) for the children to calculate % height */}
                        <div className="flex items-end justify-between h-48 md:h-64 w-full gap-2 sm:gap-8 border-b border-slate-100 pb-2">
                            {chartData.map((item, index) => (
                                <div key={index} className="flex-1 flex flex-col items-center h-full justify-end group">
                                    <span className="text-[10px] md:text-xs font-bold text-slate-900 mb-2 md:mb-3 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {item.value}%
                                    </span>

                                    <div
                                        className={`w-full max-w-[40px] md:max-w-[60px] rounded-t-lg md:rounded-t-xl transition-all duration-1000 ease-out ${item.color} shadow-lg shadow-blue-500/10 group-hover:scale-x-110`}
                                        style={{ height: `${item.value}%` }}
                                    />

                                    <span className="text-[10px] sm:text-xs font-bold text-slate-400 mt-4 text-center leading-tight h-8 truncate w-full">
                                        {item.name}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 flex justify-between text-[8px] md:text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                            <span>Baseline</span>
                            <span>100% Accuracy</span>
                        </div>
                    </div>


                    <div className="text-center lg:text-left max-w-sm w-full">
                        <div className="mb-10">
                            <h3 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 italic tracking-tighter">{accuracyData.statsTitle}</h3>
                            <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
                                {accuracyData.statsSubtitle}
                            </p>
                        </div>

                        <Link
                            href={accuracyData.cta.href}
                            onClick={(e) => handleSmoothScroll(e, accuracyData.cta.href)}
                            className="group flex items-center justify-between bg-slate-900 text-white px-8 py-5 rounded-full w-full sm:w-[75%] gap-8 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
                        >
                            <span className="text-lg font-bold">{accuracyData.cta.text}</span>
                            <div className="bg-white/10 p-2 rounded-full group-hover:translate-x-1.5 transition-transform">
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AccuracySection;
