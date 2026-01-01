import React from "react";
import { Truck, ShieldCheck, Headphones, CreditCard } from "lucide-react";

export default function FeaturesRow() {
    const features = [
        { icon: Truck, title: "ارسال رایگان", desc: "برای خریدهای بالای ۵۰۰ هزار تومان" },
        { icon: ShieldCheck, title: "ضمانت اصالت", desc: "تضمین ۱۰۰٪ تمامی محصولات" },
        { icon: Headphones, title: "پشتیبانی ۲۴/۷", desc: "پاسخگویی در تمام ساعات شبانه روز" },
        { icon: CreditCard, title: "پرداخت امن", desc: "درگاه پرداخت ایمن بانکی" },
    ];

    return (
        <section className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-card shadow-soft hover:-translate-y-1 transition-transform">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                            <f.icon className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="font-bold text-text-main text-lg">{f.title}</h3>
                            <p className="text-xs text-text-muted mt-1">{f.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
