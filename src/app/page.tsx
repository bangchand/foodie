import HomeSection from "./[section]/home";
import CountrySection from "./[section]/countrySection";
import CategorySection from "./[section]/categorySection";
import MealsSection from "./[section]/mealsSection";
import { FilterProvider } from "@/context/filterContext";
import Footer from "./[section]/footer";

export default function Home() {
  return (
    <>
      <FilterProvider>
        <HomeSection />
        <CategorySection />
        <CountrySection />
        <MealsSection />
        <Footer />
      </FilterProvider>
    </>
  );
}
