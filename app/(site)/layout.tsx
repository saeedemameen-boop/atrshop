import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UIProvider } from "@/context/UIContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/components/Toast";
import CartModal from "@/components/CartModal";
import AuthModal from "@/components/AuthModal";

export default function SiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="font-vazir bg-background text-text-main antialiased flex flex-col min-h-screen">
            <AuthProvider>
                <CartProvider>
                    <WishlistProvider>
                        <ToastProvider>
                            <UIProvider>
                                <Header />
                                <main className="flex-grow pt-[156px] md:pt-[130px]">
                                    {children}
                                </main>
                                <Footer />
                                <CartModal />
                                <AuthModal />
                            </UIProvider>
                        </ToastProvider>
                    </WishlistProvider>
                </CartProvider>
            </AuthProvider>
        </div>
    );
}
