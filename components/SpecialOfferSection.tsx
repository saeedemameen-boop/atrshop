import React from "react";

export default function SpecialOfferSection() {
    return (
        <section className="container mx-auto px-4 py-12">
            <div className="bg-gray-900 rounded-card overflow-hidden relative flex flex-col md:flex-row h-auto md:h-96">
                <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center text-white z-10">
                    <span className="text-secondary font-bold tracking-wider mb-2">پیشنهاد ویژه فصل</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">کلکسیون تابستانه</h2>
                    <p className="text-gray-300 mb-8 leading-relaxed max-w-md">
                        بهترین رایحه‌های تابستانی با ماندگاری بالا و پخش بوی فوق‌العاده. همین حالا با ۳۰٪ تخفیف خرید کنید.
                    </p>
                    <button className="bg-white text-gray-900 self-start px-8 py-3 rounded-btn font-bold hover:bg-gray-100 transition-colors">
                        مشاهده کالکشن
                    </button>
                </div>

                {/* Visual Decoration / Image placeholder */}
                <div className="md:w-1/2 bg-gray-800 relative min-h-[300px]">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-bold text-2xl">
                        تصویر با کیفیت
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white/10 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white/5 rounded-full"></div>
                </div>
            </div>
        </section>
    );
}
