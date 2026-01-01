import HeroSlider from "@/components/HeroSlider";
import FeaturesRow from "@/components/FeaturesRow";
import FlashSaleSection from "@/components/FlashSaleSection";
import GenderBanners from "@/components/GenderBanners";
import BestSellerTabs from "@/components/BestSellerTabs";
import SpecialOfferSection from "@/components/SpecialOfferSection";
import BrandsRow from "@/components/BrandsRow";
import AppPromoSection from "@/components/AppPromoSection";
import BlogTeaserSection from "@/components/BlogTeaserSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-12">
      <HeroSlider />
      <FeaturesRow />
      <FlashSaleSection />
      <GenderBanners />
      <BestSellerTabs />
      <SpecialOfferSection />
      <BrandsRow />
      <AppPromoSection />
      <BlogTeaserSection />
    </div>
  );
}
