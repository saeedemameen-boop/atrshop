"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-footer pt-16 pb-24 md:pb-8 mt-12 border-t border-gray-200">
            <div className="container mx-auto px-4">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {/* About */}
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-bold text-primary mb-4">درباره ما</h3>
                        <p className="text-text-muted text-sm leading-7 text-justify">
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است. این فروشگاه تخصصی‌ترین مرکز خرید عطر و ادکلن اورجینال است.
                        </p>
                    </div>

                    {/* Quick Access */}
                    <div className="md:col-span-1 flex flex-col items-start md:items-center">
                        <div className="w-full max-w-[200px]">
                            <h3 className="text-xl font-bold text-primary mb-4">دسترسی سریع</h3>
                            <ul className="space-y-3">
                                {["صفحه اصلی", "فروشگاه", "وبلاگ", "قوانین و مقررات", "درباره وودمارت پلاس"].map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="text-text-main text-sm hover:text-primary transition-colors">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Map Location */}
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-bold text-primary mb-4">ما کجاییم؟</h3>
                        <div className="bg-gray-200 w-full h-48 rounded-card flex items-center justify-center text-text-muted shadow-inner relative overflow-hidden group">
                            <span className="z-10">اینجا محل فروشگاه است</span>
                            <div className="absolute inset-0 bg-gray-300 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                        </div>
                    </div>
                </div>

                {/* Trust Symbols */}
                <div className="mb-12">
                    <h3 className="text-lg font-bold text-center text-text-main mb-6">نماد های اعتماد</h3>
                    <div className="flex flex-wrap justify-center gap-6">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="w-24 h-24 bg-white rounded-xl shadow-soft flex items-center justify-center text-xs text-text-muted hover:-translate-y-1 hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
                            >
                                نماد {i}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Info Bar */}
                <div className="bg-white rounded-card shadow-soft p-6 flex flex-col md:flex-row items-center justify-between gap-6 border-t-4 border-primary">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full text-primary">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-sm text-text-main">تهران، میدان انقلاب</h4>
                            <span className="text-xs text-text-muted">ارسال به سراسر کشور</span>
                        </div>
                    </div>

                    <div className="hidden md:block w-px h-10 bg-gray-200"></div>

                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-3 rounded-full text-primary">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-sm text-text-main" dir="ltr">0900 444 1234</h4>
                            <span className="text-xs text-text-muted">پاسخگویی ۲۴ ساعته</span>
                        </div>
                    </div>

                    <div className="hidden md:block w-px h-10 bg-gray-200"></div>

                    <div className="text-center md:text-right">
                        <p className="text-sm font-bold text-text-main">سامانه پیامکی ما</p>
                        <p className="text-xs text-text-muted">برای دریافت تخفیف‌ها عدد ۱ را به ۳۰۰۰۱۲۳ ارسال کنید</p>
                    </div>
                </div>

                <div className="mt-8 text-center text-xs text-text-muted">
                    © {new Date().getFullYear()} تمامی حقوق برای فروشگاه عطر محفوظ است.
                </div>
            </div>
        </footer>
    );
}
