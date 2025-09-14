import Header from '@/components/Header';
import Hero from '@/components/Hero';
import EventCarousel from '@/components/EventCarousel';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import FloorPlanDesigner from '@/components/FloorPlanDesigner';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import { useTheme } from '@/components/ThemeProvider';

export default function Home() {
  const { theme, setTheme } = useTheme();
  
  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isDark={theme === 'dark'} 
        onToggleTheme={handleToggleTheme} 
      />
      <main>
        <Hero />
        <EventCarousel />
        <Features />
        <HowItWorks />
        <FloorPlanDesigner />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}