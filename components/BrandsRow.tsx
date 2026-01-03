"use client";

import React from "react";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";

interface Brand {
    _id: string;
    title: string;
    logo: any;
}

export default function BrandsRow({ brands = [] }: { brands: Brand[] }) {
    if (!brands || brands.length === 0) return null;

    return (
        <section className="bg-gray-50 py-16 animate-fade-in-up">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-text-main relative inline-block">
                        برند هایـــــــ ادکلن
                        <span className="absolute -bottom-2 md:-bottom-4 right-0 w-full h-1 bg-gradient-to-l from-primary to-transparent rounded-full opacity-50"></span>
                    </h2>
                    <p className="text-[10px] md:text-xs font-bold text-text-muted mt-2 tracking-widest uppercase">The Best Product Site</p>
                </div>

                {/* Brands Slider/Grid */}
                <div className="relative group/slider">
                    <div className="flex overflow-x-auto gap-4 md:gap-8 pb-8 pt-4 px-4 snap-x scrollbar-hide">
                        {brands.map((brand) => (
                            <div
                                key={brand._id}
                                className="flex-shrink-0 w-32 md:w-48 h-32 md:h-40 bg-white rounded-card shadow-soft flex flex-col items-center justify-center gap-4 snap-center cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:rotate-1 border border-transparent hover:border-primary/20 group/card"
                            >
                                <div className="w-16 h-16 md:w-20 md:h-20 relative transition-transform duration-300 group-hover/card:scale-110">
                                    {brand.logo ? (
                                        <Image
                                            src={urlFor(brand.logo).url()}
                                            alt={brand.title}
                                            fill
                                            className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-gray-300">
                                            {brand.title.charAt(0)}
                                        </div>
                                    )}
                                </div>
                                <span className="text-sm font-bold text-text-muted group-hover/card:text-text-main transition-colors">{brand.title}</span>
                            </div>
                        ))}
                    </div>

                    {/* Visual fade for scroll hint (Desktop) */}
                    <div className="hidden md:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
                    <div className="hidden md:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none"></div>
                </div>
            </div>
        </section>
    );
}
