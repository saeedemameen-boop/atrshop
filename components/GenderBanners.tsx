import React from "react";
import Link from "next/link";

export default function GenderBanners() {
    return (
        <section className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Men's Banner */}
                <div className="relative h-64 md:h-80 bg-gray-200 rounded-card overflow-hidden group">
                    <div className="absolute inset-0 bg-gray-800/20 group-hover:bg-gray-800/30 transition-colors z-10"></div>
                    {/* Placeholder for Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold bg-blue-100 text-blue-900 opacity-50">
                        تصویر مردانه
                    </div>

                    <div className="absolute inset-0 z-20 flex flex-col justify-center items-start p-8 md:p-12">
                        <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md">عطر مردانه</h3>
                        <p className="text-white/90 mb-6 drop-shadow-md">جذابیت و وقار با رایحه‌های تلخ و خنک</p>
                        <Link href="#" className="bg-white text-text-main px-6 py-2 rounded-btn font-bold hover:bg-gray-100 transition-colors">
                            مشاهده محصولات
                        </Link>
                    </div>
                </div>

                {/* Women's Banner */}
                <div className="relative h-64 md:h-80 bg-gray-200 rounded-card overflow-hidden group">
                    <div className="absolute inset-0 bg-gray-800/20 group-hover:bg-gray-800/30 transition-colors z-10"></div>
                    {/* Placeholder for Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold bg-pink-100 text-pink-900 opacity-50">
                        تصویر زنانه
                    </div>

                    <div className="absolute inset-0 z-20 flex flex-col justify-center items-end p-8 md:p-12 text-right">
                        <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md">عطر زنانه</h3>
                        <p className="text-white/90 mb-6 drop-shadow-md">لطافت و زیبایی با رایحه‌های شیرین و ملایم</p>
                        <Link href="#" className="bg-white text-text-main px-6 py-2 rounded-btn font-bold hover:bg-gray-100 transition-colors">
                            مشاهده محصولات
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
