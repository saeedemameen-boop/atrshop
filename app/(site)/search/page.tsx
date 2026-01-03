"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { client, searchQuery } from "@/lib/sanity";
import ProductCard from "@/components/ProductCard";
import { Search, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            if (!query) {
                setResults([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                const data = await client.fetch(searchQuery, { term: `*${query}*` });
                setResults(data);
            } catch (error) {
                console.error("Search fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query]);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12">
                <div className="flex items-center gap-2 mb-4 text-text-muted">
                    <Link href="/" className="hover:text-primary transition-colors">خانه</Link>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    <span>جستجو</span>
                </div>
                <h1 className="text-3xl font-bold text-text-main flex items-center gap-4">
                    <Search className="w-8 h-8 text-primary" />
                    نتایج جستجو برای: <span className="text-primary">«{query}»</span>
                </h1>
                <p className="mt-2 text-text-muted font-bold text-sm">
                    {loading ? "در حال جستجو..." : `${results.length} محصول یافت شد`}
                </p>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                    <p className="text-text-muted font-bold">در حال جستجو در فروشگاه...</p>
                </div>
            ) : results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {results.map((product) => (
                        <ProductCard
                            key={product._id}
                            id={product._id}
                            title={product.title}
                            price={product.price}
                            discountPrice={product.discountPrice}
                            isNew={product.isNew}
                            images={product.images}
                            slug={product.slug}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-100 max-w-2xl mx-auto">
                    <Search className="w-20 h-20 mx-auto mb-6 text-gray-200" />
                    <h2 className="text-2xl font-bold text-text-main mb-3">محصولی یافت نشد!</h2>
                    <p className="text-text-muted mb-8">عطر یا برندی با این نام پیدا نکردیم. دوباره تلاش کنید.</p>
                    <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary transition-all">
                        مشاهده همه محصولات
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        }>
            <SearchContent />
        </Suspense>
    );
}
