import Image from "next/image";
import { brandConfig } from "../config/brand";

export default function Footer() {
    return (
        <footer id="blogs" className="bg-[#0f172a] text-white py-16 md:py-24 scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4 flex flex-col gap-8">
                        <div className="text-2xl font-bold flex items-center gap-2">
                            <div className="relative w-8 h-8">
                                <Image
                                    src={brandConfig.logo}
                                    alt={`${brandConfig.name} Logo`}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            {brandConfig.name}
                        </div>
                        <p className="text-slate-400 max-w-xs text-sm leading-relaxed">
                            {brandConfig.description}
                        </p>
                    </div>

                    <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-12">
                        <div className="flex flex-col gap-6">
                            <h4 className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Research</h4>
                            <nav className="flex flex-col gap-4 text-sm font-medium text-slate-400">
                                <a href="#" className="hover:text-white transition-colors">For Patients</a>
                                <a href="#" className="hover:text-white transition-colors">For Life Sciences</a>
                                <a href="#" className="hover:text-white transition-colors">How it Works</a>
                                <a href="#" className="hover:text-white transition-colors">How to Join</a>
                            </nav>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h4 className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Company</h4>
                            <nav className="flex flex-col gap-4 text-sm font-medium text-slate-400">
                                <a href="#" className="hover:text-white transition-colors">Home</a>
                                <a href="#" className="hover:text-white transition-colors">About</a>
                                <a href="#" className="hover:text-white transition-colors">Careers</a>
                                <a href="#" className="hover:text-white transition-colors">Blog</a>
                            </nav>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h4 className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Connect</h4>
                            <nav className="flex flex-col gap-4 text-sm font-medium text-slate-400">
                                <a href={`mailto:hello@${brandConfig.name.toLowerCase()}.ai`} className="hover:text-white transition-colors">Email Us</a>
                                <span className="text-slate-400">(415) 801-0572</span>
                                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                                <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                            </nav>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                    <span>©{new Date().getFullYear()} {brandConfig.name}</span>
                    <div className="flex gap-4">
                        <span>San Francisco, CA</span>
                        <span className="hidden md:inline">•</span>
                        <span>Established 2014</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
