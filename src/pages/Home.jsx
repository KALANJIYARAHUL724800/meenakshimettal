import React from "react";
import HeroBanner from "../components/home/HeroBanner";
import TrustFeatures from "../components/home/TrustFeatures";
import ShopByCategory from "../components/home/ShopByCategory";
import NewProducts from "../components/home/NewProducts";
import OnSaleProducts from "../components/home/OnSaleProducts";
import BestSellers from "../components/home/BestSellers";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
function Home() {
  return (
    <main className="home-page">
      <HeroBanner />
      <TrustFeatures />
      <ShopByCategory />
      {/* <CategorySection /> */}
      <FeaturedProducts />
      <NewProducts />
      <OnSaleProducts />
      <BestSellers />
    </main>
  );
}

export default Home;