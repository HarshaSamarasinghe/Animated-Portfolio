import { ScrollSequence } from './components/ScrollSequence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { BehindDesignsSection } from './components/BehindDesignsSection';
import { ProgrammingLanguagesSection } from './components/ProgrammingLanguagesSection';

export function App() {
  return (
    <>
      <ScrollSequence />
      <Navbar />
      <main className="portfolio-content">
        <HeroSection />
        <TrustedBrandsSection />
        <BehindDesignsSection />
        <ProgrammingLanguagesSection />
      </main>
    </>
  );
}

export default App;
