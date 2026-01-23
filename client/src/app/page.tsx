import FeaturedHero from "@/components/FeaturedHero";
import ProductList from "@/components/ProductList";
import Image from "next/image";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div className="">
      <FeaturedHero/>
      <ProductList category={category} params="homepage"/>
    </div>
  );
};

export default Homepage;
