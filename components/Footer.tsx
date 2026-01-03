import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Facebook, Youtube, MapPin, Phone, Mail, ChevronLeft } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-footer pt-16 pb-8 border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* About Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex flex-col items-start gap-1">
                            <h2 className="text-2xl font-bold text-text-main">عطر وودمارت</h2>
                            <span className="text-xs text-text-muted bg-white/50 px-2 py-0.5 rounded-full">اصل بخرید!!</span>
                        </Link>
                        <p className="text-sm text-text-muted leading-7 text-justify">
                            فروشگاه اینترنتی عطر وودمارت، مرجع تخصصی نقد و بررسی و فروش آنلاین عطر و ادکلن‌های اورجینال از معتبرترین برندهای جهان. ما با تضمین اصالت و بهترین قیمت، تجربه‌ای متفاوت از خرید عطر را برای شما رقم می‌زنیم.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all shadow-sm">
                                    <Icon className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:pr-8">
                        <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                            دسترسی سریع
                        </h3>
                        <ul className="space-y-4">
                            {["فروشگاه", "عطرهای مردانه", "عطرهای زنانه", "جدیدترین‌ها", "تخفیف‌های ویژه", "وبلاگ"].map((link, i) => (
                                <li key={i}>
                                    <Link href="#" className="text-sm text-text-muted hover:text-primary transition-colors flex items-center gap-2 group">
                                        <ChevronLeft className="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                            راهنمای مشتریان
                        </h3>
                        <ul className="space-y-4">
                            {["قوانین و مقررات", "شرایط بازگشت کالا", "نحوه ثبت سفارش", "روش‌های ارسال", "سوالات متداول", "تماس با ما"].map((link, i) => (
                                <li key={i}>
                                    <Link href="#" className="text-sm text-text-muted hover:text-primary transition-colors flex items-center gap-2 group">
                                        <ChevronLeft className="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                            اطلاعات تماس
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <p className="text-sm text-text-muted leading-6">تهران، میدان انقلاب، خیابان کارگر شمالی، ساختمان ۱۲۳، واحد ۴</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                                <p className="text-sm text-text-muted" dir="ltr">021 - 1234 5678</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                                <p className="text-sm text-text-muted">info@woodmart.ir</p>
                            </div>
                        </div>
                        {/* Trust Symbols Placeholder */}
                        <div className="flex gap-4 pt-4">
                            <div className="w-16 h-20 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center opacity-50 grayscale hover:grayscale-0 transition-all">
                                <span className="text-[10px] text-center font-bold">نماد اعتماد</span>
                            </div>
                            <div className="w-16 h-20 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center opacity-50 grayscale hover:grayscale-0 transition-all">
                                <span className="text-[10px] text-center font-bold">ساماندهی</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-gray-200 text-center">
                    <p className="text-xs text-text-muted leading-7">
                        تمامی حقوق این وب‌سایت متعلق به <strong>عطر وودمارت</strong> می‌باشد و هرگونه کپی‌برداری غیرقانونی است. طراحی و توسعه با ❤️
                    </p>
                </div>
            </div>
        </footer>
    );
}
