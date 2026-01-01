"use client";

import React from "react";

export default function HeroSlider() {
    return (
        <section className="w-full h-[60vh] md:h-[500px] bg-gray-100 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
            <div className="text-center z-10 px-4">
                <h2 className="text-4xl md:text-6xl font-bold text-text-main mb-4 animate-fade-in-up">
                    عطر خود را پیدا کنید
                </h2>
                <p className="text-lg text-text-muted mb-8 max-w-2xl mx-auto">
                    مجموعه‌ای از بهترین عطرهای جهان با ضمانت اصالت و ماندگاری
                </p>
                <button className="bg-primary text-white px-8 py-3 rounded-btn shadow-lg hover:bg-opacity-90 transition-transform hover:scale-105">
                    همین حالا خرید کنید
                </button>
            </div>
        </section>
    );
}
