"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { brandConfig } from "../config/brand";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-20 flex items-center">
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-12">

                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative w-10 h-10">
                            <Image
                                src={brandConfig.logo}
                                alt={`${brandConfig.name} Logo`}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">
                            {brandConfig.name}
                        </span>
                    </Link>


                    <div className="hidden lg:flex items-center gap-8">
                        {brandConfig.navigation.map((item: any) => {
                            const isPurple = item.color === "purple";
                            const isCyan = item.color === "cyan";

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`
                                        group flex items-center gap-1 text-[15px] font-medium transition-colors
                                        ${isPurple ? "hover:text-purple-600" : ""}
                                        ${isCyan ? "hover:text-cyan-600" : ""}
                                        ${!item.color ? "text-slate-600 hover:text-slate-900" : "text-slate-600"}
                                    `}
                                >
                                    {item.name}
                                    {item.style === "arrow" && (
                                        <span
                                            className={`
                                                flex items-center justify-center w-5 h-5 rounded-md transition-all
                                                ${isPurple ? "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white" : ""}
                                                ${isCyan ? "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white" : ""}
                                            `}
                                        >
                                            <ArrowUpRight className="w-3 h-3" />
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>


                <div className="hidden lg:flex items-center gap-4">
                    <Link
                        href={brandConfig.actions.demo.href}
                        className="px-4 py-2 rounded-md border border-slate-300 text-[15px] font-medium text-slate-700 hover:bg-slate-50 transition-all"
                    >
                        {brandConfig.actions.demo.text}
                    </Link>
                    <Link
                        href={brandConfig.actions.access.href}
                        className="px-4 py-2 rounded-md bg-slate-900 text-white text-[15px] font-medium hover:bg-slate-800 transition-all shadow-sm"
                    >
                        {brandConfig.actions.access.text}
                    </Link>
                </div>


                <button
                    className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-white opacity-100 z-[9999] lg:hidden flex flex-col h-[100dvh]">

                    <div className="flex-none w-full h-20 flex items-center justify-between px-6 border-b border-slate-100 bg-white z-[10000]">
                        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                            <div className="relative w-10 h-10">
                                <Image
                                    src={brandConfig.logo}
                                    alt={`${brandConfig.name} Logo`}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-slate-900">
                                {brandConfig.name}
                            </span>
                        </Link>
                        <button
                            className="p-2 text-slate-600 hover:text-slate-900 transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-grow overflow-y-auto px-6 py-8 flex flex-col gap-6 bg-white opacity-100 relative z-[9999]">
                        {brandConfig.navigation.map((item: any) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-[17px] font-medium text-slate-900 border-b border-slate-50 pb-4 flex items-center justify-between"
                            >
                                <span>{item.name}</span>
                                {item.style === "arrow" && (
                                    <span className={`
                                        flex items-center justify-center w-7 h-7 rounded-lg
                                        ${item.color === 'purple' ? 'bg-purple-100 text-purple-600' : ''}
                                        ${item.color === 'cyan' ? 'bg-cyan-100 text-cyan-600' : ''}
                                        ${!item.color ? 'bg-slate-100 text-slate-600' : ''}
                                    `}>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </span>
                                )}
                            </Link>
                        ))}

                        <div className="flex flex-col gap-3 mt-4 pb-12">
                            <Link
                                href={brandConfig.actions.demo.href}
                                onClick={() => setIsOpen(false)}
                                className="w-full py-3.5 text-center text-base font-medium text-slate-700 bg-slate-50 border border-slate-100 rounded-xl"
                            >
                                {brandConfig.actions.demo.text}
                            </Link>
                            <Link
                                href={brandConfig.actions.access.href}
                                onClick={() => setIsOpen(false)}
                                className="w-full py-3.5 text-center text-base font-medium text-white bg-slate-900 rounded-xl shadow-lg shadow-slate-200"
                            >
                                {brandConfig.actions.access.text}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
