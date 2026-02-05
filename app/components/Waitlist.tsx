"use client";
import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Waitlist() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("submitting");

        await new Promise(resolve => setTimeout(resolve, 1000));
        setStatus("success");
        setEmail("");
    };

    if (status === "success") {
        return (
            <section id="waitlist" className="py-24 bg-white scroll-mt-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="bg-slate-900 rounded-[3rem] p-12 text-center text-white shadow-2xl overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-50" />
                        <div className="relative z-10 flex flex-col items-center gap-6">
                            <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="w-10 h-10 text-cyan-400" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">You're on the list!</h2>
                            <p className="text-slate-400 text-lg max-w-md mx-auto">
                                Thank you for your interest. Our team will get back to you shortly with exclusive access details.
                            </p>
                            <button
                                onClick={() => setStatus("idle")}
                                className="mt-4 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                            >
                                Submit another email
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="waitlist" className="py-24 bg-white scroll-mt-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-50" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-md text-[10px] font-bold tracking-[0.2em] mb-6 uppercase text-cyan-400">
                                Fast Track
                            </div>
                            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">
                                Get Early Access
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                Join the exclusive list of healthcare providers and patients shaping the future of care.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="relative">
                            <div className="flex flex-col gap-4">
                                <div className="relative">
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    className="w-full bg-white text-slate-900  text-lg rounded-2xl px-6 py-5 hover:bg-cyan-50 transition-all flex items-center justify-center gap-2 group/btn disabled:opacity-50"
                                >
                                    {status === "submitting" ? "Requesting..." : "Request Access"}
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                                <p className="text-center text-slate-500 text-xs">
                                    By requesting access, you agree to our Terms and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
