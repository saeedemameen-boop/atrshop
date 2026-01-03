"use client";

import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { urlFor } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";

interface Slide {
    _id: string;
    title: string;
    subtitle?: string;
    description?: string;
    image: any;
    link?: string;
    buttonText?: string;
}

const MOCK_SLIDES = [
    {
        _id: 'mock-1',
        title: 'مجموعه عطرهای لوکس پاییزی',
        subtitle: 'با رایحه‌ای ماندگار',
        description: 'تخفیف ویژه برای اولین خرید شما از مجموعه جدید',
        image: null, // We'll handle null image in the render
        link: '/shop',
        buttonText: 'مشاهده مجموعه'
    }
];

export default function HeroSlider({ slides = [] }: { slides: Slide[] }) {
    const [current, setCurrent] = useState(0);
    const displaySlides = slides.length > 0 ? slides : MOCK_SLIDES;

    const nextSlide = () => setCurrent((prev) => (prev === displaySlides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrent((prev) => (prev === 0 ? displaySlides.length - 1 : prev - 1));

    useEffect(() => {
        if (displaySlides.length > 1) {
            const timer = setInterval(nextSlide, 5000);
            return () => clearInterval(timer);
        }
    }, [displaySlides.length]);

    if (!displaySlides || displaySlides.length === 0) return null;

    return (
        <section className="container mx-auto px-4 mt-6">
            <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden group shadow-2xl">

                {displaySlides.map((slide, index) => (
                    <div
                        key={slide._id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                    >
                        {/* Background Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-primary/20">
                            <div className="absolute inset-0 opacity-10 bg-[url('/pattern.png')] bg-repeat"></div>
                        </div>

                        {/* Content Container */}
                        <div className="absolute inset-0 flex items-center justify-between px-8 md:px-20 overflow-hidden">

                            {/* Product Image */}
                            <div className={`flex-1 flex justify-center transition-transform duration-1000 ${index === current ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                                }`}>
                                <div className="relative w-48 h-64 md:w-64 md:h-80 transition-transform duration-700 hover:scale-105">
                                    {slide.image ? (
                                        <Image
                                            src={urlFor(slide.image).url()}
                                            alt={slide.title}
                                            fill
                                            className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white/20 border border-white/10">
                                            تصویر اسلایدر
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className={`flex-1 text-right text-white transition-all duration-1000 delay-300 ${index === current ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
                                }`}>
                                <h2 className="text-3xl md:text-6xl font-black mb-2 tracking-tight drop-shadow-lg leading-tight">
                                    {slide.title}
                                </h2>
                                {slide.subtitle && (
                                    <h3 className="text-lg md:text-3xl font-bold mb-4 opacity-90">
                                        {slide.subtitle}
                                    </h3>
                                )}
                                {slide.description && (
                                    <p className="text-sm md:text-xl text-white/80 drop-shadow-md max-w-lg mr-auto">
                                        {slide.description}
                                    </p>
                                )}

                                <Link
                                    href={slide.link || "/shop"}
                                    className="inline-block mt-8 bg-white text-text-main px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all shadow-lg hover:-translate-y-1"
                                >
                                    {slide.buttonText || "خرید محصول"}
                                </Link>
                            </div>

                        </div>
                    </div>
                ))}

                {displaySlides.length > 1 && (
                    <>
                        {/* Navigation Arrows */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-all opacity-0 group-hover:opacity-100"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-primary transition-all opacity-0 group-hover:opacity-100"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        {/* Indicators */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                            {displaySlides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-white w-8" : "bg-white/40"
                                        }`}
                                ></button>
                            ))}
                        </div>
                    </>
                )}

            </div>
        </section>
    );
}
