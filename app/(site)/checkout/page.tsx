"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/Toast";
import {
    CreditCard,
    Truck,
    MapPin,
    ShieldCheck,
    ShoppingBag,
    Loader2,
    ChevronLeft,
    AlertCircle
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CheckoutPage() {
    const { user, loading: authLoading } = useAuth();
    const { items, subtotal, clearCart } = useCart();
    const { addToast } = useToast();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [fetchingProfile, setFetchingProfile] = useState(true);

    const [shippingInfo, setShippingInfo] = useState({
        full_name: "",
        phone_number: "",
        address: "",
        city: "",
        postal_code: ""
    });

    useEffect(() => {
        if (user) {
            fetchUserProfile();
        } else if (!authLoading) {
            setFetchingProfile(false);
        }
    }, [user, authLoading]);

    const fetchUserProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user?.id)
                .single();

            if (!error && data) {
                setShippingInfo({
                    full_name: data.full_name || "",
                    phone_number: data.phone_number || "",
                    address: data.address || "",
                    city: data.city || "",
                    postal_code: data.postal_code || ""
                });
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        } finally {
            setFetchingProfile(false);
        }
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            addToast("لطفاً ابتدا وارد حساب کاربری خود شوید", "error");
            return;
        }

        if (items.length === 0) {
            addToast("سبد خرید شما خالی است", "error");
            return;
        }

        setLoading(true);

        try {
            // 1. Create the order
            const { data: order, error: orderError } = await supabase
                .from('orders')
                .insert({
                    user_id: user.id,
                    total_amount: subtotal,
                    status: 'pending',
                    payment_status: 'unpaid',
                    shipping_address: shippingInfo
                })
                .select()
                .single();

            if (orderError) throw orderError;

            // 2. Add order items
            const orderItems = items.map(item => ({
                order_id: order.id,
                product_id: item.id,
                product_name: item.title,
                quantity: item.quantity,
                price: item.price
            }));

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(orderItems);

            if (itemsError) throw itemsError;

            // Success!
            addToast("سفارش شما با موفقیت ثبت شد", "success");
            clearCart();
            router.push(`/success`);
        } catch (error: any) {
            addToast(error.message || "خطا در ثبت سفارش", "error");
        } finally {
            setLoading(false);
        }
    };

    if (authLoading || fetchingProfile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-soft">
                    <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold mb-4">نیاز به ورود</h1>
                    <p className="text-text-muted mb-8">برای نهایی کردن خرید، باید وارد حساب کاربری خود شوید.</p>
                    <Link href="/" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary transition-all block text-center">
                        بازگشت به صفحه اصلی
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <h1 className="text-2xl font-bold mb-4">سبد خرید شما خالی است</h1>
                <Link href="/shop" className="text-primary font-bold hover:underline">مشاهده فروشگاه</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-text-main mb-8 border-r-4 border-primary pr-4">تسویه حساب</h1>

                <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left: Shipping Info */}
                    <div className="lg:col-span-8 space-y-6">
                        <section className="bg-white rounded-2xl shadow-soft p-6 md:p-8">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary" />
                                اطلاعات ارسال سفارش
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-text-muted">نام و نام خانوادگی تحویل گیرنده</label>
                                    <input
                                        type="text"
                                        required
                                        value={shippingInfo.full_name}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, full_name: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all font-medium"
                                        placeholder="مثال: علی محمدی"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-text-muted">شماره تماس اضطراری</label>
                                    <input
                                        type="text"
                                        required
                                        value={shippingInfo.phone_number}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone_number: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all text-left font-medium"
                                        placeholder="0912*******"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-text-muted">استان / شهر</label>
                                    <input
                                        type="text"
                                        required
                                        value={shippingInfo.city}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all font-medium"
                                        placeholder="مثال: تهران"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-text-muted">کد پستی</label>
                                    <input
                                        type="text"
                                        required
                                        value={shippingInfo.postal_code}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, postal_code: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all font-medium"
                                        placeholder="کد پستی ۱۰ رقمی"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-sm font-bold text-text-muted">آدرس دقیق پستی</label>
                                    <textarea
                                        required
                                        rows={3}
                                        value={shippingInfo.address}
                                        onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-all font-medium"
                                        placeholder="خیابان، کوچه، پلاک، واحد..."
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="bg-white rounded-2xl shadow-soft p-6 md:p-8">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-primary" />
                                شیوه پرداخت
                            </h2>
                            <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                        <CreditCard className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <span className="font-bold text-text-main block">پرداخت اینترنتی</span>
                                        <span className="text-[10px] text-text-muted">شتاب و تمام کارت‌های عضو عضو شبکه</span>
                                    </div>
                                </div>
                                <div className="w-6 h-6 rounded-full border-4 border-primary bg-white flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8 sticky top-[160px]">
                            <h2 className="text-xl font-bold mb-6">خلاصه خرید</h2>

                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 relative overflow-hidden">
                                            {item.image ? (
                                                <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-300">IMAGE</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-xs font-bold text-text-main line-clamp-1">{item.title}</h4>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-[10px] text-text-muted">{item.quantity} عدد</span>
                                                <span className="text-xs font-bold text-text-main">{(item.price * item.quantity).toLocaleString()} تومان</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-text-muted">مجموع خرید:</span>
                                    <span className="font-bold text-text-main">{subtotal.toLocaleString()} تومان</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-text-muted">هزینه ارسال:</span>
                                    <span className="text-green-500 font-bold">رایگان</span>
                                </div>
                                <div className="border-t border-gray-100 pt-3 flex justify-between">
                                    <span className="font-bold text-lg">مبلغ قابل پرداخت:</span>
                                    <span className="font-bold text-2xl text-primary">{subtotal.toLocaleString()} تومان</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary text-white py-4 rounded-xl font-bold mt-8 shadow-lg shadow-primary/20 hover:bg-secondary transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                                ثبت سفارش و پرداخت
                            </button>

                            <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-3 text-[10px] font-bold text-text-muted">
                                    <ShieldCheck className="w-4 h-4 text-green-500" />
                                    تضمین اصالت و سلامت فیزیکی کالا
                                </div>
                                <div className="flex items-center gap-3 text-[10px] font-bold text-text-muted">
                                    <Truck className="w-4 h-4 text-primary" />
                                    زمان تحویل: ۱ تا ۳ روز کاری
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
