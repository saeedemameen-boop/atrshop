import React from "react";
import Link from "next/link";
import { User, MessageCircle, ChevronLeft } from "lucide-react";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

interface BlogPost {
    _id: string;
    title: string;
    slug: { current: string };
    excerpt: string;
    mainImage: any;
    publishedAt: string;
    author: string;
    category: string;
}

export default function BlogSection({ posts = [] }: { posts: BlogPost[] }) {
    if (!posts || posts.length === 0) return null;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return {
            day: date.toLocaleDateString('fa-IR', { day: 'numeric' }),
            month: date.toLocaleDateString('fa-IR', { month: 'long' })
        };
    };

    return (
        <section className="container mx-auto px-4 py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-10 border-b border-gray-100 pb-4">
                {/* Left side: View All Link */}
                <Link href="/blog" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all group">
                    مشاهده همه مطالب
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Link>

                {/* Right side: Title */}
                <div className="flex flex-col items-end">
                    <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                        <span className="text-text-muted text-xs md:text-sm font-normal hidden sm:inline-block">The Best Product Site</span>
                        <span className="text-text-main">مطالب</span>
                        <span className="text-primary">وبسایت</span>
                    </h2>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {posts.slice(0, 4).map(post => {
                    const { day, month } = formatDate(post.publishedAt);
                    return (
                        <article key={post._id} className="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 flex flex-col group">
                            {/* Image & Date */}
                            <div className="relative aspect-video bg-gray-100 flex items-center justify-center text-text-muted overflow-hidden">
                                {post.mainImage ? (
                                    <Image
                                        src={urlFor(post.mainImage).url()}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <span className="opacity-20 font-bold">BLOG IMAGE</span>
                                )}

                                {/* Date Badge */}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-center min-w-[45px] shadow-md border border-gray-100 z-10">
                                    <span className="block text-lg font-bold text-text-main leading-none">{day}</span>
                                    <span className="block text-[10px] text-text-muted mt-1">{month}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 flex flex-col flex-1">
                                <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full self-center mb-4">
                                    {post.category}
                                </span>

                                <h3 className="text-sm font-bold text-text-main mb-4 text-center group-hover:text-primary transition-colors min-h-[40px] line-clamp-2 leading-6">
                                    {post.title}
                                </h3>

                                <div className="flex items-center justify-center gap-4 text-[10px] text-text-muted mb-6">
                                    <span className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        ارسال توسط {post.author}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MessageCircle className="w-3 h-3" />
                                        ۰
                                    </span>
                                </div>

                                <p className="text-[11px] leading-6 text-text-muted mb-6 text-center line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <Link
                                    href={`/blog/${post.slug.current}`}
                                    className="mt-auto text-primary text-[11px] font-bold border-t border-gray-50 pt-4 text-center hover:opacity-80 transition-opacity"
                                >
                                    ادامه مطلب
                                </Link>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
