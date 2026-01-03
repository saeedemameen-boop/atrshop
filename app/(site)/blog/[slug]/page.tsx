import React from "react";
import Link from "next/link";
import { Calendar, User, ArrowRight, Share2 } from "lucide-react";
import { client, singleBlogPostQuery, urlFor } from "@/lib/sanity";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";

export const revalidate = 60;

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const post = await client.fetch(singleBlogPostQuery, { slug });

    if (!post) {
        notFound();
    }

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
            {/* Breadcrumb */}
            <nav className="text-sm text-text-muted mb-8 flex gap-2">
                <Link href="/" className="hover:text-primary">خانه</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-primary">وبلاگ</Link>
                <span>/</span>
                <span className="text-text-main font-bold">{post.title}</span>
            </nav>

            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-8">
                    {post.category && (
                        <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full mb-4">
                            {post.category}
                        </span>
                    )}
                    <h1 className="text-3xl md:text-4xl font-bold text-text-main leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="flex items-center justify-between flex-wrap gap-4 border-b border-gray-100 pb-6">
                        <div className="flex items-center gap-6 text-[11px] font-bold text-text-muted">
                            <span className="flex items-center gap-2">
                                <User className="w-4 h-4 text-primary" />
                                نویسنده: {post.author}
                            </span>
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary" />
                                {formatDate(post.publishedAt)}
                            </span>
                        </div>
                        <button className="text-text-muted hover:text-primary transition-colors">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Featured Image */}
                {post.mainImage && (
                    <div className="aspect-video relative rounded-2xl overflow-hidden mb-12 shadow-lg">
                        <Image
                            src={urlFor(post.mainImage).url()}
                            alt={post.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-pink max-w-none text-text-main leading-8 text-justify">
                    <PortableText
                        value={post.content}
                        components={{
                            block: {
                                h2: ({ children }) => <h2 className="text-2xl font-bold mt-10 mb-4 text-text-main">{children}</h2>,
                                h3: ({ children }) => <h3 className="text-xl font-bold mt-8 mb-3 text-text-main">{children}</h3>,
                                normal: ({ children }) => <p className="mb-6">{children}</p>,
                            },
                            list: {
                                bullet: ({ children }) => <ul className="list-disc pr-6 mb-6 space-y-2">{children}</ul>,
                                number: ({ children }) => <ol className="list-decimal pr-6 mb-6 space-y-2">{children}</ol>,
                            },
                        }}
                    />
                </div>

                {/* Author Section */}
                <div className="mt-16 p-8 bg-gray-50 rounded-2xl flex items-center gap-6 border border-gray-100">
                    <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden relative border-2 border-white shadow-sm">
                        {post.authorImage ? (
                            <Image
                                src={urlFor(post.authorImage).url()}
                                alt={post.author}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl font-bold text-gray-400">
                                {post.author?.[0]}
                            </div>
                        )}
                    </div>
                    <div>
                        <h4 className="font-bold text-text-main text-lg mb-1">درباره نویسنده</h4>
                        <p className="text-text-muted text-sm">{post.author}</p>
                    </div>
                </div>

                {/* Back Link */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                    <Link
                        href="/blog"
                        className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all"
                    >
                        <ArrowRight className="w-5 h-5" />
                        بازگشت به وبلاگ
                    </Link>
                </div>
            </article>
        </div>
    );
}
