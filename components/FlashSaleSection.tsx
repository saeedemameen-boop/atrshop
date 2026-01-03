"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCountDown } from "@/hooks/useCountDown";
import { urlFor } from "@/lib/sanity";

// Custom Product Card for Flash Sale
const FlashProductCard = ({ product }: { product: any }) => {
    return (
        <div className="bg-white rounded-2xl p-4 relative group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col shadow-lg">
            {/* Labels */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {product.discountPrice && <span className="bg-[#ff6b6b] text-white text-[10px] font-bold px-2 py-1 rounded">حراج</span>}
            </div>
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                {product.isNew && <span className="bg-[#4cd137] text-white text-[10px] font-bold px-2 py-1 rounded">جدید</span>}
            </div>

            {/* Image */}
            <div className="aspect-square relative mb-4 flex items-center justify-center p-4">
                {product.images && product.images[0] ? (
                    <Image
                        src={urlFor(product.images[0]).url()}
                        alt={product.title}
                        fill
                        className="object-contain p-2"
                    />
                ) : (
                    <div className="relative w-full h-full bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center text-text-muted">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl opacity-10">Image</span>
                            <span className="text-[10px] opacity-20 mt-2">محصول دمو</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="text-center flex-1 flex flex-col">
                <h3 className="text-sm font-bold text-text-main mb-2 line-clamp-2 min-h-[40px]">{product.title}</h3>

                <div className="mt-auto space-y-3">
                    {/* Price */}
                    <div className="flex flex-col items-center">
                        {product.discountPrice ? (
                            <>
                                <span className="text-xs text-text-muted line-through">{(product.price || 0).toLocaleString()} تومان</span>
                                <span className="text-lg font-bold text-[#ff6b6b]">{(product.discountPrice || 0).toLocaleString()} تومان</span>
                            </>
                        ) : (
                            <span className="text-lg font-bold text-text-main">{(product.price || 0).toLocaleString()} تومان</span>
                        )}
                    </div>

                    {/* Progress Bar (Mock for UI) */}
                    <div className="w-full">
                        <div className="flex justify-between text-[10px] text-text-muted mb-1 px-1">
                            <span>فروش رفته: {Math.floor(Math.random() * 40 + 60)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#ff6b6b] rounded-full"
                                style={{ width: `${Math.floor(Math.random() * 40 + 60)}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Product Timer (Mock) */}
                    <div className="flex items-center justify-center gap-2 text-center pt-2 border-t border-gray-50">
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-text-main leading-none">{Math.floor(Math.random() * 60)}</span>
                            <span className="text-[9px] text-text-muted">ثانیه</span>
                        </div>
                        <span className="text-gray-300 pb-2">:</span>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-text-main leading-none">{Math.floor(Math.random() * 60)}</span>
                            <span className="text-[9px] text-text-muted">دقیقه</span>
                        </div>
                        <span className="text-gray-300 pb-2">:</span>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-text-main leading-none">{Math.floor(Math.random() * 24)}</span>
                            <span className="text-[9px] text-text-muted">ساعت</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* Link Overlay */}
            <Link href={product.slug?.current ? `/product/${product.slug.current}` : "/shop"} className="absolute inset-0 z-20" aria-label={product.title}></Link>
        </div>
    );
};

const MOCK_PRODUCTS = [
    { _id: 'm1', title: 'عطر شنل - نسخه دمو ۱', price: 5600000, discountPrice: 4800000, isNew: true, images: null },
    { _id: 'm2', title: 'ادکلن دیور - نسخه دمو ۲', price: 7200000, discountPrice: 6100000, isNew: false, images: null },
    { _id: 'm3', title: 'عطر کرید اونتوس - دمو ۳', price: 12000000, discountPrice: 9500000, isNew: true, images: null },
    { _id: 'm4', title: 'عطر آمواج - نسخه دمو ۴', price: 8500000, discountPrice: 7200000, isNew: false, images: null },
];

export default function FlashSaleSection({ products = [] }: { products: any[] }) {
    const [days, hours, minutes, seconds] = useCountDown("2026-01-10T00:00:00");
    const displayProducts = products.length > 0 ? products : MOCK_PRODUCTS;

    return (
        <section className="relative overflow-hidden py-12 mb-12">
            {/* Background with Wave and Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#fca5a5] to-[#f87171] z-0"></div>

            {/* Top Wave (SVG) */}
            <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-[0]">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(113%+1.3px)] h-[60px] md:h-[100px] fill-white">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
                    <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="fill-[#fcdcd1]"></path>
                    <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-20">
                {/* Header Section */}
                <div className="text-center text-white mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-md">محصولات حراجی وودمارت پلاس</h2>

                    {/* Main Timer */}
                    <div className="flex items-center justify-center gap-6 md:gap-8 text-center" dir="ltr">
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold">{seconds}</span>
                            <span className="text-sm opacity-90">ثانیه</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold">{minutes}</span>
                            <span className="text-sm opacity-90">دقیقه</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold">{hours}</span>
                            <span className="text-sm opacity-90">ساعت</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-3xl md:text-4xl font-bold">{days}</span>
                            <span className="text-sm opacity-90">روز</span>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {displayProducts.slice(0, 4).map(product => (
                        <FlashProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>

            {/* Bottom Curve */}
            <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-[0] rotate-180">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(113%+1.3px)] h-[40px] md:h-[60px] fill-white">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                </svg>
            </div>
        </section>
    );
}
