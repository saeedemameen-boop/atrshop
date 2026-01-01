"use client";

import React from "react";
import { Link } from "lucide-react";

export default function FlashSaleSection() {
    return (
        <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-right">
                    <h2 className="text-3xl font-bold mb-2">پیشنهاد شگفت‌انگیز</h2>
                    <p className="opacity-90 mb-6">فرصت را از دست ندهید! تخفیف‌های ویژه تا ۵۰٪</p>
                    <div className="flex gap-4 text-text-main font-bold justify-center md:justify-start">
                        <div className="bg-white p-3 rounded-lg min-w-[60px] text-center">
                            <span className="block text-xl">02</span>
                            <span className="text-xs font-normal text-text-muted">ساعت</span>
                        </div>
                        <div className="bg-white p-3 rounded-lg min-w-[60px] text-center">
                            <span className="block text-xl">45</span>
                            <span className="text-xs font-normal text-text-muted">دقیقه</span>
                        </div>
                        <div className="bg-white p-3 rounded-lg min-w-[60px] text-center">
                            <span className="block text-xl">12</span>
                            <span className="text-xs font-normal text-text-muted">ثانیه</span>
                        </div>
                    </div>
                </div>

                {/* Placeholder for Product Card Slider */}
                <div className="w-full md:w-1/2 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-4 p-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="inline-block w-64 bg-white rounded-card shadow-lg p-4 text-text-main whitespace-normal">
                            <div className="bg-gray-100 h-40 rounded-lg mb-4 flex items-center justify-center text-text-muted">تصویر محصول</div>
                            <h3 className="font-bold mb-2">عطر لوکس شماره {i}</h3>
                            <div className="flex justify-between items-center">
                                <span className="text-primary font-bold">۲,۵۰۰,۰۰۰ ت</span>
                                <span className="text-text-muted line-through text-sm">۳,۰۰۰,۰۰۰</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
