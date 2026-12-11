import HeroSection from '@/components/HeroSection';
import ThaliBuilder from '@/components/ThaliBuilder';
import MenuBook from '@/components/MenuBook';
import RecipeSpotlight from '@/components/RecipeSpotlight';
import RecipeCalculator from '@/components/RecipeCalculator';
import TableBooking from '@/components/TableBooking';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ThaliBuilder />
      <MenuBook />
      <RecipeSpotlight />
      <RecipeCalculator />
      <TableBooking />
      <Footer />
    </>
  );
}
