import React from "react";

export default function GiftBanner() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="relative h-[250px] rounded-3xl overflow-hidden group shadow-xl">
                {/* Background Image Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b6b] to-[#fca5a5]">
                    <div className="absolute inset-0 opacity-20 bg-[url('/pattern.png')] bg-repeat"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-between px-8 md:px-20">

                    {/* Images Column (Left in RTL, Right structurally if absolute/flex) */}
                    <div className="hidden md:flex items-end gap-4 h-full pb-6">
                        <div className="w-24 h-40 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 transform -rotate-12 translate-y-4"></div>
                        <div className="w-28 h-48 bg-white/30 backdrop-blur-md rounded-xl border border-white/40 transform rotate-6"></div>
                        <div className="w-24 h-36 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 transform -rotate-3 translate-y-8"></div>
                    </div>

                    {/* Text Column */}
                    <div className="text-right max-w-xl">
                        <h2 className="text-2xl md:text-4xl font-black text-white mb-6 drop-shadow-md">
                            انواع ادکلن های مناسب هدیه
                        </h2>
                        <p className="text-white/90 text-sm md:text-base leading-8 font-medium">
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطر آنچنان که لازم است ...
                        </p>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 right-1/4 w-60 h-60 bg-primary/20 rounded-full blur-3xl"></div>
            </div>
        </section>
    );
}
