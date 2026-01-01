"use client";
import React from "react";

export default function BrandsRow() {
    const brands = ["Chanel", "Dior", "Versace", "Gucci", "Tom Ford", "Creed"];

    return (
        <section className="container mx-auto px-4 py-12 border-t border-gray-100">
            <h2 className="text-2xl font-bold text-center mb-8 text-text-main">برندهای محبوب</h2>
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                {brands.map((brand, i) => (
                    <div key={i} className="text-xl md:text-2xl font-serif font-bold text-text-muted hover:text-text-main cursor-pointer transition-colors">
                        {brand}
                    </div>
                ))}
            </div>
        </section>
    );
}
