import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Categories from "@/components/Categories";
import Welcome from "@/components/Welcome";
import Gallery from "@/components/Gallery";
import Treatments from "@/components/Treatments";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Watch from "@/components/Watch";

export default function Home() {
  const year = new Date().getFullYear();
  return (
    <>
      <Preloader />
      <main id="main" className="page">
        <Hero year={year} />
        <Services />
        <Categories />
        <Welcome />
        <Gallery />
        <Treatments />
        <Reviews />
        <Watch />
        <Visit />
      </main>
    </>
  );
}
