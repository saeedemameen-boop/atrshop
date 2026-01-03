"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight, ShoppingBag, Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function SuccessPage() {
    useEffect(() => {
        // Trigger confetti on mount
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
            <div className="max-w-2xl w-full text-center">
                <div className="relative inline-block mb-8">
                    <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-25"></div>
                    <CheckCircle className="w-24 h-24 text-green-500 relative z-10" />
                </div>

                <h1 className="text-4xl font-black text-text-main mb-4">سفارش شما با موفقیت ثبت شد!</h1>
                <p className="text-text-muted text-lg font-bold mb-10 max-w-md mx-auto">
                    بابت اعتماد شما سپاسگزاریم. عطر و بوی خوش خیلی زود به دستتان خواهد رسید.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft flex items-center gap-4 text-right group hover:border-primary transition-all">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-text-main group-hover:text-primary transition-colors">پیگیری سفارش</h3>
                            <p className="text-xs text-text-muted">وضعیت لحظه‌ای در پنل کاربری</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-soft flex items-center gap-4 text-right group hover:border-primary transition-all">
                        <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500">
                            <Heart className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-text-main group-hover:text-primary transition-colors">لیست علاقه‌مندی</h3>
                            <p className="text-xs text-text-muted">محصولات مورد علاقه شما</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/orders"
                        className="w-full sm:w-auto bg-text-main text-white px-8 py-4 rounded-2xl font-black hover:bg-black transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-2"
                    >
                        مشاهده سفارشات
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        href="/"
                        className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-2xl font-black hover:bg-secondary transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                    >
                        بازگشت به فروشگاه
                        <ShoppingBag className="w-5 h-5" />
                    </Link>
                </div>

                <div className="mt-16 border-t border-gray-100 pt-8">
                    <p className="text-sm text-text-muted font-bold">
                        سوال یا نیاز به راهنمایی دارید؟ با
                        <Link href="/contact" className="text-primary hover:underline mx-1">پشتیبانی وودمارت</Link>
                        تماس بگیرید.
                    </p>
                </div>
            </div>
        </div>
    );
}
