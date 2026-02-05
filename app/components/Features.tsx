import { brandConfig } from "../config/brand";
import { Database, Activity, Beaker } from "lucide-react";

const IconMap: any = {
    Database: Database,
    Activity: Activity,
    Beaker: Beaker,
};

export default function Features() {
    return (
        <section id="features" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Soft glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-cyan-100/50 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {brandConfig.features.map((feature, idx) => {
                        const Icon = IconMap[feature.icon] || Activity;
                        return (
                            <div key={idx} className="flex flex-col items-start group">
                                <div className="p-4 rounded-2xl bg-white shadow-sm border border-slate-100 mb-8 group-hover:shadow-md transition-all group-hover:-translate-y-1">
                                    <Icon className="w-8 h-8 text-slate-900" />
                                </div>
                                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4 tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    {feature.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}
