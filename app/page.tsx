import { Hero } from "@/components/Hero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Features } from "@/components/Features";
import { ProductDetails } from "@/components/ProductDetails";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <BeforeAfter />
      <Features />
      <ProductDetails />
      <Reviews />
    </>
  );
}
