"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function GenderBanners() {
    return (
        <section className="container mx-auto px-4 pt-8">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Men's Banner */}
                <div className="flex-1 relative h-64 md:h-80 rounded-card overflow-hidden group cursor-pointer shadow-soft">
                    <div className="absolute inset-0 bg-blue-950 transition-transform duration-700 group-hover:scale-105">
                        {/* Placeholder for Image */}
                        <div className="w-full h-full opacity-30 bg-[url('/placeholder-men.jpg')] bg-cover bg-center"></div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>

                    <div className="absolute inset-0 p-8 flex flex-col justify-center items-start z-10">
                        <span className="text-white/80 text-sm mb-2 transform bg-white/10 px-3 py-1 rounded backdrop-blur-sm">کالکشن جدید</span>
                        <h3 className="text-3xl font-bold text-white mb-2">ادکلن های مردانه</h3>
                        <p className="text-gray-200 text-sm mb-6 max-w-xs">خوش رایحه ترین ادکلن های مردانه با ماندگاری بالا</p>
                        <Link
                            href="#"
                            className="bg-white text-text-main px-6 py-2.5 rounded-btn text-sm font-bold flex items-center gap-2 hover:bg-white hover:scale-105 transition-all shadow-lg"
                        >
                            مشاهده محصولات
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Women's Banner */}
                <div className="flex-1 relative h-64 md:h-80 rounded-card overflow-hidden group cursor-pointer shadow-soft">
                    <div className="absolute inset-0 bg-rose-900 transition-transform duration-700 group-hover:scale-105">
                        {/* Placeholder for Image */}
                        <div className="w-full h-full opacity-30 bg-[url('/placeholder-women.jpg')] bg-cover bg-center"></div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>

                    <div className="absolute inset-0 p-8 flex flex-col justify-center items-start z-10">
                        <span className="text-white/80 text-sm mb-2 transform bg-white/10 px-3 py-1 rounded backdrop-blur-sm">پیشنهاد ویژه</span>
                        <h3 className="text-3xl font-bold text-white mb-2">ادکلن های زنانه</h3>
                        <p className="text-gray-200 text-sm mb-6 max-w-xs">لطافت و زیبایی بی نظیر با رایحه های گلی و میوه ای</p>
                        <Link
                            href="#"
                            className="bg-white text-text-main px-6 py-2.5 rounded-btn text-sm font-bold flex items-center gap-2 hover:bg-white hover:scale-105 transition-all shadow-lg"
                        >
                            مشاهده محصولات
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
