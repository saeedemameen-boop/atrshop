"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { ShoppingBag, Package, Clock, ChevronLeft, Loader2 } from "lucide-react";
import Link from "next/link";

interface OrderItem {
    id: string;
    product_name: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    total_amount: number;
    status: string;
    created_at: string;
    payment_status: string;
    order_items: OrderItem[];
}

export default function OrdersPage() {
    const { user, loading: authLoading } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchOrders();
        } else if (!authLoading) {
            setLoading(false);
        }
    }, [user, authLoading]);

    const fetchOrders = async () => {
        try {
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items (*)
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setOrders(data || []);
        } catch (error: any) {
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-700';
            case 'shipped': return 'bg-blue-100 text-blue-700';
            case 'processing': return 'bg-yellow-100 text-yellow-700';
            case 'pending': return 'bg-gray-100 text-gray-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'delivered': return 'تحویل شده';
            case 'shipped': return 'ارسال شده';
            case 'processing': return 'در حال پردازش';
            case 'pending': return 'در انتظار';
            case 'cancelled': return 'لغو شده';
            default: return status;
        }
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <h1 className="text-2xl font-bold mb-4">برای مشاهده تاریخچه سفارشات وارد شوید</h1>
                <Link href="/" className="text-primary font-bold hover:underline">بازگشت به خانه</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-text-main mb-8 border-r-4 border-primary pr-4 flex items-center gap-3">
                    <Package className="w-8 h-8 text-primary" />
                    تاریخچه سفارشات
                </h1>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
                        <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                        <p className="text-text-muted mb-6">هنوز هیچ سفارشی ثبت نکرده‌اید</p>
                        <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary transition-all">
                            شروع خرید
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                                {/* Order Header */}
                                <div className="bg-gray-50/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
                                    <div className="flex items-center gap-6">
                                        <div className="space-y-1">
                                            <span className="text-[10px] text-text-muted block">تاریخ ثبت</span>
                                            <div className="flex items-center gap-1 text-sm font-bold text-text-main">
                                                < Clock className="w-4 h-4 text-gray-400" />
                                                {new Date(order.created_at).toLocaleDateString('fa-IR')}
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-[10px] text-text-muted block">کد سفارش</span>
                                            <span className="text-sm font-bold text-text-main">#{order.id.slice(0, 8).toUpperCase()}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-[10px] text-text-muted block">مبلغ کل</span>
                                            <span className="text-sm font-bold text-primary">{order.total_amount.toLocaleString()} تومان</span>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                        {getStatusLabel(order.status)}
                                    </div>
                                </div>

                                {/* Order Content */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {order.order_items.map((item) => (
                                            <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-[10px] text-gray-300">
                                                        IMAGE
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-bold text-text-main">{item.product_name}</h4>
                                                        <span className="text-xs text-text-muted">{item.quantity} عدد</span>
                                                    </div>
                                                </div>
                                                <span className="text-sm font-bold text-text-main">{item.price.toLocaleString()} تومان</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 flex justify-end">
                                        <button className="flex items-center gap-1 text-primary text-xs font-bold hover:gap-2 transition-all">
                                            مشاهده جزئیات بیشتر
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
