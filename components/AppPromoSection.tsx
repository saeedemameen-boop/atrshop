import React from "react";
import { MoveDown, Star } from "lucide-react";

export default function AppPromoSection() {
    return (
        <section className="bg-primary/5 py-16 overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-8 md:mb-0 text-center md:text-right">
                    <span className="text-secondary font-bold text-sm mb-2 block">اپلیکیشن موبایل</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">خرید راحت‌تر با اپلیکیشن</h2>
                    <p className="text-text-muted mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
                        با نصب اپلیکیشن فروشگاه، از تخفیف‌های اختصاصی بهره‌مند شوید و سفارشات خود را به راحتی پیگیری کنید.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                            <div className="bg-white/10 p-1 rounded">
                                <Star className="w-6 h-6" />
                            </div>
                            <div className="text-right">
                                <span className="block text-[10px] opacity-80">Download on the</span>
                                <span className="font-bold text-sm">App Store</span>
                            </div>
                        </button>
                        <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                            <div className="bg-white/10 p-1 rounded">
                                <MoveDown className="w-6 h-6" />
                            </div>
                            <div className="text-right">
                                <span className="block text-[10px] opacity-80">Get it on</span>
                                <span className="font-bold text-sm">Google Play</span>
                            </div>
                        </button>
                    </div>
                </div>

                <div className="md:w-1/2 flex justify-center relative">
                    {/* Phone Mockup Placeholder */}
                    <div className="w-64 h-[500px] bg-white border-8 border-gray-900 rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center bg-gray-100">
                        <span className="text-text-muted rotate-90 whitespace-nowrap">App Screen Preview</span>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -z-10 bg-secondary/20 w-80 h-80 rounded-full blur-3xl -bottom-10 right-10"></div>
                </div>
            </div>
        </section>
    );
}
