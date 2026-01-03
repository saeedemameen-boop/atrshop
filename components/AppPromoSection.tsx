import React from "react";
import Link from "next/link";
import { Download, Smartphone, ArrowLeft, User } from "lucide-react";

export default function AppAndBlogSection() {
    const blogPosts = [
        {
            id: 1,
            category: "عطر و ادکلن",
            title: "معرفی بهترین عطرهای زنانه پاییزی",
            excerpt: "با فرا رسیدن فصل پاییز، انتخاب عطری گرم و دلنشین می‌تواند استایل شما را تکمیل کند. در این مقاله به معرفی...",
            author: "admina",
            date: "۱۲ دی ۱۴۰۲"
        },
        {
            id: 2,
            category: "آموزشی",
            title: "شناخت نت و رایحه انواع عطر",
            excerpt: "آشنایی با هرم بویایی و نت‌های آغازین، میانی و پایانی به شما کمک می‌کند تا انتخابی هوشمندانه‌تر داشته باشید.",
            author: "admina",
            date: "۱۰ دی ۱۴۰۲"
        },
        {
            id: 3,
            category: "عطر و ادکلن",
            title: "معرفی بهترین عطرهای مردانه پاییزی",
            excerpt: "پاییز فصل رنگ‌ها و رایحه‌هاست. عطرهای تلخ و چوبی مردانه در این فصل طرفداران بسیاری دارند.",
            author: "admina",
            date: "۰۵ دی ۱۴۰۲"
        }
    ];

    return (
        <section className="bg-white py-16 border-t border-gray-100">
            <div className="container mx-auto px-4">

                {/* App Promo Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20 animate-fade-in-up">
                    <div className="md:w-1/2 text-center md:text-right">
                        <h2 className="text-3xl font-bold text-text-main mb-1">اپلیکیشنـــــ فروشگاهی وودمارت</h2>
                        <span className="text-xs font-bold text-text-muted tracking-widest uppercase block mb-6">The Best Product Site</span>

                        <p className="text-text-muted leading-8 mb-8 text-justify">
                            با دانلود اپلیکیشن اختصاصی ما، به دنیایی از رایحه‌های ماندگار و تخفیف‌های شگفت‌انگیز دسترسی خواهید داشت. تجربه‌ای سریع، راحت و امن از خرید آنلاین عطر و ادکلن را با اپلیکیشن ما تجربه کنید. همین حالا دانلود کنید و از مزایای ویژه کاربران اپلیکیشن بهره‌مند شوید.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button className="bg-primary text-white rounded-xl px-6 py-3 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                                </div>
                                <div className="text-right">
                                    <span className="block text-[10px] opacity-90">نسخه اندروید</span>
                                    <span className="font-bold text-sm">دریافت از لینک مستقیم</span>
                                </div>
                            </button>
                            <button className="bg-gray-800 text-white rounded-xl px-6 py-3 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                <div className="bg-white/10 p-2 rounded-lg">
                                    <Smartphone className="w-5 h-5" />
                                </div>
                                <div className="text-right">
                                    <span className="block text-[10px] opacity-90">نسخه اندروید</span>
                                    <span className="font-bold text-sm">دانلود اپلیکیشن از بازار</span>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="md:w-1/2 flex justify-center">
                        {/* Mobile Mockup */}
                        <div className="relative w-64 h-[450px] bg-gray-900 rounded-[2.5rem] shadow-2xl border-4 border-gray-800 overflow-hidden group">
                            <div className="absolute top-0 left-0 right-0 h-6 bg-gray-800 rounded-b-xl z-20 w-32 mx-auto"></div>
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center text-text-muted font-bold relative z-10 group-hover:scale-105 transition-transform duration-500">
                                App Screen
                            </div>
                            {/* Gloss effect */}
                            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-20"></div>
                        </div>
                    </div>
                </div>

                {/* Blog Divider */}
                <hr className="border-gray-100 mb-16" />

                {/* Blog Section */}
                <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <div className="text-center mb-12">
                        <h2 className="text-2xl md:text-3xl font-bold text-text-main">مطالب وبسایت The Best Product Site</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {blogPosts.map((post) => (
                            <article key={post.id} className="group flex flex-col items-start">
                                {/* Card Image */}
                                <div className="w-full aspect-[16/10] bg-gray-200 rounded-card overflow-hidden mb-4 relative shadow-md">
                                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                                    <div className="w-full h-full flex items-center justify-center text-text-muted bg-gray-100 group-hover:bg-gray-200 group-hover:scale-105 transition-all duration-700">
                                        تصویر شاخص
                                    </div>
                                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-[10px] font-bold px-2 py-1 rounded shadow-sm z-20">
                                        {post.category}
                                    </span>
                                </div>

                                {/* Meta */}
                                <div className="flex items-center gap-4 text-[10px] text-text-muted mb-3 w-full border-b border-gray-50 pb-2">
                                    <span className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        {post.author}
                                    </span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span>{post.date}</span>
                                </div>

                                {/* Content */}
                                <h3 className="text-lg font-bold text-text-main mb-3 leading-snug group-hover:text-primary transition-colors cursor-pointer">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-text-muted leading-relaxed mb-4 text-justify line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <Link href="#" className="mt-auto text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                                    ادامه مطلب
                                    <ArrowLeft className="w-3 h-3" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
