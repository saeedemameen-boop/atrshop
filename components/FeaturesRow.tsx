import React from "react";
import { Truck, CreditCard, RefreshCw, ShieldCheck, Headset } from "lucide-react";

export default function FeaturesRow() {
    const features = [
        {
            id: 1,
            icon: <Truck className="w-10 h-10 text-text-muted stroke-[1.5]" />,
            title: "ارسال سریع سفارشات",
            desc: "۲ تا ۷ روز بعد از سفارش",
        },
        {
            id: 2,
            icon: <CreditCard className="w-10 h-10 text-text-muted stroke-[1.5]" />,
            title: "پرداخت در محل",
            desc: "با استفاده از کارت بانکی",
        },
        {
            id: 3,
            icon: <RefreshCw className="w-10 h-10 text-text-muted stroke-[1.5]" />,
            title: "ضمانت بازگشت وجه",
            desc: "بدون قید و شرط",
        },
        {
            id: 4,
            icon: <ShieldCheck className="w-10 h-10 text-text-muted stroke-[1.5]" />,
            title: "ضمانت اصالت کالا",
            desc: "تضمین کیفیت محصول",
        },
        {
            id: 5,
            icon: <Headset className="w-10 h-10 text-text-muted stroke-[1.5]" />,
            title: "پشتیبانی ۲۴ ساعته",
            desc: "قبل و بعد از خرید",
        },
    ];

    return (
        <div className="container mx-auto px-4 mt-8 mb-12">
            <div className="bg-white rounded-2xl shadow-soft py-8 px-4 border border-gray-100">
                <div className="flex flex-wrap items-center justify-between gap-y-8 gap-x-4">
                    {features.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 flex-1 min-w-[200px] justify-center md:justify-start group"
                        >
                            <div className="relative">
                                {/* Icon Background Blob */}
                                <div className="absolute -inset-2 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                                <div className="relative text-text-muted group-hover:text-primary transition-colors duration-300">
                                    {item.icon}
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="font-bold text-text-main text-sm lg:text-base group-hover:text-primary transition-colors">{item.title}</h3>
                                <p className="text-xs text-text-muted mt-1">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
