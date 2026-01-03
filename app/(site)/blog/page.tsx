import React from "react";
import Link from "next/link";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { client, blogPostQuery } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

export const revalidate = 60;

export default async function BlogPage() {
    const posts = await client.fetch(blogPostQuery);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-text-main mb-2">وبلاگ</h1>
                <p className="text-text-muted">آخرین مقالات و نکات درباره عطر و ادکلن</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post: any) => (
                    <article key={post._id} className="bg-white rounded-card shadow-soft overflow-hidden group flex flex-col">
                        <Link href={`/blog/${post.slug.current}`}>
                            <div className="aspect-video bg-gray-100 relative overflow-hidden">
                                {post.mainImage ? (
                                    <Image
                                        src={urlFor(post.mainImage).url()}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                                        تصویر شاخص
                                    </div>
                                )}
                                {post.category && (
                                    <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">
                                        {post.category}
                                    </span>
                                )}
                            </div>
                        </Link>

                        <div className="p-6 flex flex-col flex-1">
                            <div className="flex items-center gap-4 text-[10px] font-bold text-text-muted mb-3">
                                <span className="flex items-center gap-1">
                                    <User className="w-3 h-3 text-primary" />
                                    ارسال توسط {post.author}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-primary" />
                                    {formatDate(post.publishedAt)}
                                </span>
                            </div>

                            <Link href={`/blog/${post.slug.current}`}>
                                <h2 className="text-lg font-bold text-text-main mb-3 hover:text-primary transition-colors line-clamp-2 min-h-[56px]">
                                    {post.title}
                                </h2>
                            </Link>

                            <p className="text-text-muted text-xs leading-6 mb-6 line-clamp-3">
                                {post.excerpt}
                            </p>

                            <Link
                                href={`/blog/${post.slug.current}`}
                                className="mt-auto text-primary text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all"
                            >
                                ادامه مطلب
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
