import { createFileRoute } from "@tanstack/react-router";
import { getHeroSlides } from "~/lib/hero-slides";
import { Hero } from "~/components/home/hero";
import { Navbar } from "~/components/shared/navbar";
import { TopSellerPicks } from "~/components/home/top-seller-picks";
import { NewArrivals } from "~/components/home/new-arrivals";
import { BrowseCategories } from "~/components/home/browse-categories";
import { Worldwide } from "~/components/home/worldwide";
import { Footer } from "~/components/home/footer";

export const Route = createFileRoute("/(public)/_public/")({
  loader: () => getHeroSlides(),
  component: Home,
});

function Home() {
  const slides = Route.useLoaderData();
  return (
    <>
      <Hero slides={slides} />
      <div className="flex flex-col w-full p-6 pb-12 sm:p-[60px] sm:pb-24 space-y-5">
        <TopSellerPicks />
        <NewArrivals />
        <BrowseCategories />
      </div>
      <Worldwide />
      <Footer />
    </>
  );
}
