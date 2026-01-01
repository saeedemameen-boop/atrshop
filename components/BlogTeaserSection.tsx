import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogTeaserSection() {
    const posts = [
        {
            title: "راهنمای انتخاب عطر مناسب فصل",
            excerpt: "چگونه عطری انتخاب کنیم که با آب و هوای فصل سازگار باشد؟",
            date: "۱۲ دی ۱۴۰۲"
        },
        {
            title: "تفاوت عطر، ادوپرفیوم و ادوتویلت",
            excerpt: "بررسی تفاوت‌های غلظت و ماندگاری انواع خوشبوکننده‌ها.",
            date: "۱۰ دی ۱۴۰۲"
        },
        {
            title: "بهترین عطرهای مردانه سال ۲۰۲۴",
            excerpt: "لیستی از پرفروش‌ترین و محبوب‌ترین عطرهای مردانه جدید.",
            date: "۰۵ دی ۱۴۰۲"
        }
    ];

    return (
        <section className="container mx-auto px-4 py-16">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-text-main">آخرین نوشته‌ها</h2>
                <Link href="#" className="flex items-center gap-2 text-primary hover:text-secondary transition-colors text-sm font-bold">
                    مشاهده وبلاگ
                    <ArrowLeft className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {posts.map((post, i) => (
                    <article key={i} className="group cursor-pointer">
                        <div className="mb-4 overflow-hidden rounded-card">
                            <div className="bg-gray-200 aspect-[4/3] w-full flex items-center justify-center text-text-muted group-hover:scale-105 transition-transform duration-500">
                                تصویر مقاله
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
                            <span>{post.date}</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span>توسط ادمین</span>
                        </div>
                        <h3 className="font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors">
                            {post.title}
                        </h3>
                        <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                            {post.excerpt}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
